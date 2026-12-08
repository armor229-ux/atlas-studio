// Procedural 3D models for the 6 Zina products, ported exactly from the
// 3D preview's buildProduct(): no GLB files, all geometry built in code.
// Materials flagged userData.main are recoloured by setColour(); the
// perfume bottle material is also flagged. The candle flame is named
// "flame" so the shop loop can flicker it.
import * as THREE from "three";

function std(color: number, rough = 0.55, metal = 0.08): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}

export function buildProduct(id: string, colourHex: number): THREE.Group {
  const g = new THREE.Group();
  const main = std(colourHex, 0.5, 0.1);
  (main as THREE.MeshStandardMaterial).userData.main = true;
  const dark = std(0x2a2620, 0.4, 0.3);
  const goldM = std(0xc9a227, 0.3, 0.9);
  const white = std(0xf4f1e8, 0.6, 0.02);

  if (id === "bag") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 0.55), main);
    g.add(body);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.34, 0.59), main);
    flap.position.y = 0.36;
    g.add(flap);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 10, 32, Math.PI), main);
    handle.position.y = 0.52;
    g.add(handle);
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.06), goldM);
    clasp.position.set(0, 0.3, 0.31);
    g.add(clasp);
    [-0.55, 0.55].forEach((x) => {
      const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.08, 12), goldM);
      stud.rotation.x = Math.PI / 2;
      stud.position.set(x, 0.52, 0.2);
      g.add(stud);
    });
  }
  if (id === "sunglasses") {
    const glassM = new THREE.MeshStandardMaterial({ color: 0x1c2733, roughness: 0.12, metalness: 0.4 });
    [-0.52, 0.52].forEach((x) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 10, 36), main);
      rim.position.x = x;
      g.add(rim);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.31, 32), glassM);
      lens.position.x = x;
      g.add(lens);
      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.05), main);
      temple.position.set(x + (x < 0 ? -0.33 : 0.33), 0.22, -0.5);
      g.add(temple);
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.07), main);
    bridge.position.y = 0.16;
    g.add(bridge);
    g.rotation.x = 0.25;
  }
  if (id === "watch") {
    const strap = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.17, 12, 44), main);
    strap.scale.set(1, 1.25, 1);
    g.add(strap);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.14, 40), goldM);
    face.rotation.x = Math.PI / 2;
    face.position.z = 0.1;
    g.add(face);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.44, 40), white);
    dial.position.z = 0.18;
    g.add(dial);
    const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.02), dark);
    h1.position.set(0, 0.09, 0.2);
    g.add(h1);
    const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.02), dark);
    h2.position.set(0.09, 0, 0.2);
    g.add(h2);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 14), goldM);
    pin.rotation.x = Math.PI / 2;
    pin.position.z = 0.2;
    g.add(pin);
  }
  if (id === "sneakers") {
    const sole = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.2, 0.62), white);
    sole.position.y = -0.42;
    g.add(sole);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.5, 0.56), main);
    upper.position.set(-0.22, -0.1, 0);
    upper.rotation.z = 0.1;
    g.add(upper);
    const toe = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.56), main);
    toe.position.set(0.55, -0.24, 0);
    toe.rotation.z = -0.12;
    g.add(toe);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.5), main);
    collar.position.set(-0.62, 0.12, 0);
    g.add(collar);
    for (let i = 0; i < 3; i++) {
      const lace = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.5), white);
      lace.position.set(0.08 - i * 0.24, 0.18 - i * 0.03, 0);
      lace.rotation.z = 0.35;
      g.add(lace);
    }
    g.rotation.y = -0.5;
  }
  if (id === "candle") {
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.85, 36), main);
    g.add(glass);
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 36), white);
    wax.position.y = 0.36;
    g.add(wax);
    const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), dark);
    wick.position.y = 0.46;
    g.add(wick);
    const flame = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xffb03a, emissive: 0xff8c1a, emissiveIntensity: 1.6, roughness: 0.4 })
    );
    flame.scale.set(0.75, 1.5, 0.75);
    flame.position.y = 0.62;
    flame.name = "flame";
    g.add(flame);
    const glow = new THREE.PointLight(0xff9c2e, 0.9, 4);
    glow.position.y = 0.8;
    g.add(glow);
  }
  if (id === "perfume") {
    const bottleMat = new THREE.MeshStandardMaterial({ color: colourHex, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.92 });
    bottleMat.userData.main = true;
    const bottle = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.0, 0.4), bottleMat);
    g.add(bottle);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.42), white);
    label.position.set(0, -0.05, 0.205);
    g.add(label);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.16, 18), goldM);
    neck.position.y = 0.57;
    g.add(neck);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 0.4), goldM);
    cap.position.y = 0.8;
    g.add(cap);
    g.userData.bottleMat = bottleMat;
  }

  const mains: THREE.Material[] = [];
  g.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.material && (mesh.material as THREE.MeshStandardMaterial).userData?.main) {
      mains.push(mesh.material as THREE.Material);
    }
  });
  g.userData.mains = mains;
  g.rotation.y = -0.4;
  return g;
}
