import { duplicateExists, hashIp, insertOrder, markNotified, recentCount } from "@/lib/orders-db";

const PLAN_PRICES: Record<string, number> = { starter: 1500, business: 2900, premium: 4900 };
const ERR = {
  en: { json:"Invalid JSON body.", body:"Invalid request body.", name:"Your name is required.",
    contact:"Phone or email is required.", contactFmt:"Enter a valid phone number or email.",
    biz:"Your business type is required.", msg:"Tell us more must be text.",
    plan:"Choose a valid plan.", long:"One of the fields is too long.",
    dup:"This request was already received. We will get back to you soon.",
    rate:"Too many requests. Please try again later.", server:"Something went wrong, please try again." },
  fr: { json:"Corps JSON invalide.", body:"Requête invalide.", name:"Votre nom est requis.",
    contact:"Téléphone ou e-mail requis.", contactFmt:"Saisissez un numéro de téléphone ou un e-mail valide.",
    biz:"Votre type d'activité est requis.", msg:"Le message doit être du texte.",
    plan:"Choisissez une formule valide.", long:"Un des champs est trop long.",
    dup:"Cette demande a déjà été reçue. Nous vous répondrons bientôt.",
    rate:"Trop de demandes. Veuillez réessayer plus tard.", server:"Une erreur s'est produite, veuillez réessayer." },
  ar: { json:"بيانات غير صالحة.", body:"طلب غير صالح.", name:"اسمك مطلوب.",
    contact:"الهاتف أو البريد الإلكتروني مطلوب.", contactFmt:"أدخل رقم هاتف أو بريداً إلكترونياً صحيحاً.",
    biz:"نوع نشاطك مطلوب.", msg:"يجب أن تكون الرسالة نصاً.",
    plan:"اختر خطة صالحة.", long:"أحد الحقول طويل جداً.",
    dup:"لقد استلمنا هذا الطلب من قبل. سنرد عليك قريباً.",
    rate:"طلبات كثيرة جداً. حاول مرة أخرى لاحقاً.", server:"حدث خطأ، حاول مرة أخرى." },
} as const;
type Locale = keyof typeof ERR;
const clean = (v: unknown) => typeof v === "string"
  ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : "";
function makeId(): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6); crypto.getRandomValues(bytes);
  return "AS-" + [...bytes].map(b => chars[b % chars.length]).join("");
}
async function notify(o: {id:string;name:string;contact:string;businessType:string;message:string;plan:string;price:number;deposit:number}) {
  const key = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || "Atlas Studio <onboarding@resend.dev>",
        to: [to], subject: `Atlas Studio request ${o.id} — ${o.plan} ${o.price} MAD`,
        text: `Name: ${o.name}\nContact: ${o.contact}\nBusiness: ${o.businessType}\nPlan: ${o.plan} (${o.price} MAD, deposit ${o.deposit} MAD)\nMessage: ${o.message || "-"}\nRef: ${o.id}`,
      }),
    });
    return res.ok;
  } catch { return false; }
}
export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return Response.json({ error: ERR.en.json }, { status: 400 }); }
  if (typeof body !== "object" || body === null)
    return Response.json({ error: ERR.en.body }, { status: 400 });
  const b = body as Record<string, unknown>;
  const locale: Locale = b.locale === "fr" || b.locale === "ar" ? b.locale : "en";
  const e = ERR[locale];
  if (clean(b.website)) // honeypot: silently accept, store nothing
    return Response.json({ id: makeId(), plan: "business", price: 2900, deposit: 1450 });
  const name = clean(b.name), contact = clean(b.contact),
    businessType = clean(b.businessType), message = clean(b.message);
  const planKey = typeof b.plan === "string" ? b.plan : "";
  const price = PLAN_PRICES[planKey];
  const errors: string[] = [];
  if (!name) errors.push(e.name);
  if (!contact) errors.push(e.contact);
  else if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^[+()\-.\s\d]{6,20}$/.test(contact)))
    errors.push(e.contactFmt);
  if (!businessType) errors.push(e.biz);
  if (b.message !== undefined && b.message !== null && typeof b.message !== "string") errors.push(e.msg);
  if (typeof price !== "number") errors.push(e.plan);
  if (name.length > 120 || contact.length > 160 || businessType.length > 160 || message.length > 4000)
    errors.push(e.long);
  if (errors.length) return Response.json({ error: errors.join(" ") }, { status: 400 });
  try {
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
    const ipHash = hashIp(ip);
    if (recentCount("ip_hash", ipHash, 60) >= 5 || recentCount("contact", contact, 60) >= 5)
      return Response.json({ error: e.rate }, { status: 429 });
    if (duplicateExists(contact, planKey, message, 10))
      return Response.json({ error: e.dup }, { status: 409 });
    const order = { id: makeId(), name, contact, businessType, message,
      plan: planKey, price, deposit: price / 2, locale, ipHash };
    insertOrder(order);
    if (await notify(order)) markNotified(order.id);
    return Response.json({ id: order.id, plan: planKey, price, deposit: price / 2 });
  } catch (err) {
    console.error("[orders] failed", err instanceof Error ? err.message : "unknown");
    return Response.json({ error: e.server }, { status: 500 });
  }
}
export async function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}
