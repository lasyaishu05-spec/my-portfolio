import * as THREE from "three";

const hairMaterial = new THREE.MeshStandardMaterial({
  color: "#1b101f",
  roughness: 0.72,
  metalness: 0.02,
});

const accentMaterial = new THREE.MeshStandardMaterial({
  color: "#d86bb5",
  emissive: "#4c1238",
  emissiveIntensity: 0.2,
  roughness: 0.45,
  metalness: 0.05,
});

const makeupMaterial = new THREE.MeshBasicMaterial({
  color: "#f08abf",
  depthTest: false,
});

const lashMaterial = new THREE.MeshBasicMaterial({
  color: "#08040a",
  depthTest: false,
});

const shirtMaterial = new THREE.MeshStandardMaterial({
  color: "#f5d7ff",
  emissive: "#2a0a32",
  emissiveIntensity: 0.12,
  roughness: 0.5,
  metalness: 0.03,
});

function prepareMesh(mesh: THREE.Mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return mesh;
}

function createLongHair() {
  const group = new THREE.Group();
  group.name = "girl-avatar-hair";

  const backHair = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), hairMaterial)
  );
  backHair.name = "girl-avatar-back-hair";
  backHair.position.set(0, 0.35, -0.42);
  backHair.scale.set(0.82, 1.38, 0.36);
  group.add(backHair);

  const leftStrand = prepareMesh(
    new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 1.35, 8, 18), hairMaterial)
  );
  leftStrand.name = "girl-avatar-left-hair-strand";
  leftStrand.position.set(0.55, 0.1, -0.06);
  leftStrand.rotation.set(0.1, 0, -0.18);
  leftStrand.scale.set(0.9, 1, 0.72);
  group.add(leftStrand);

  const rightStrand = leftStrand.clone();
  rightStrand.name = "girl-avatar-right-hair-strand";
  rightStrand.position.x = -0.55;
  rightStrand.rotation.z = 0.18;
  group.add(rightStrand);

  const fringe = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), hairMaterial)
  );
  fringe.name = "girl-avatar-soft-fringe";
  fringe.position.set(0, 1.02, 0.38);
  fringe.scale.set(0.68, 0.22, 0.18);
  group.add(fringe);

  const headband = prepareMesh(
    new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.035, 10, 40, Math.PI), accentMaterial)
  );
  headband.name = "girl-avatar-headband";
  headband.position.set(0, 1.05, 0.08);
  headband.rotation.set(1.38, 0, 0);
  headband.scale.set(1.08, 0.92, 1);
  group.add(headband);

  const bowLeft = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 12), accentMaterial)
  );
  bowLeft.name = "girl-avatar-bow-left";
  bowLeft.position.set(0.34, 1.12, 0.2);
  bowLeft.scale.set(1.45, 0.72, 0.38);
  bowLeft.rotation.z = 0.45;
  group.add(bowLeft);

  const bowRight = bowLeft.clone();
  bowRight.name = "girl-avatar-bow-right";
  bowRight.position.x = 0.66;
  bowRight.rotation.z = -0.45;
  group.add(bowRight);

  const bowKnot = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 10), accentMaterial)
  );
  bowKnot.name = "girl-avatar-bow-knot";
  bowKnot.position.set(0.5, 1.12, 0.22);
  group.add(bowKnot);

  return group;
}

function createRootGirlFeatures() {
  const group = new THREE.Group();
  group.name = "girl-avatar-root-features";

  const backHair = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), hairMaterial)
  );
  backHair.name = "girl-avatar-large-back-hair";
  backHair.position.set(0, 1.17, -0.16);
  backHair.scale.set(0.78, 1.04, 0.26);
  group.add(backHair);

  const leftHair = prepareMesh(
    new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.25, 10, 24), hairMaterial)
  );
  leftHair.name = "girl-avatar-large-left-hair";
  leftHair.position.set(0.58, 0.98, 0.1);
  leftHair.rotation.set(0.03, 0, -0.16);
  group.add(leftHair);

  const rightHair = leftHair.clone();
  rightHair.name = "girl-avatar-large-right-hair";
  rightHair.position.x = -0.58;
  rightHair.rotation.z = 0.16;
  group.add(rightHair);

  const frontBang = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), hairMaterial)
  );
  frontBang.name = "girl-avatar-front-bangs";
  frontBang.position.set(0, 1.72, 0.35);
  frontBang.scale.set(0.58, 0.16, 0.12);
  group.add(frontBang);

  const ponyTail = prepareMesh(
    new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 1.2, 10, 24), hairMaterial)
  );
  ponyTail.name = "girl-avatar-pony-tail";
  ponyTail.position.set(-0.82, 1.0, -0.22);
  ponyTail.rotation.set(0.1, 0.08, -0.35);
  group.add(ponyTail);

  const headband = prepareMesh(
    new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.035, 12, 48, Math.PI),
      accentMaterial
    )
  );
  headband.name = "girl-avatar-large-headband";
  headband.position.set(0, 1.67, 0.31);
  headband.rotation.set(1.45, 0, 0);
  group.add(headband);

  const bowLeft = prepareMesh(
    new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 12), accentMaterial)
  );
  bowLeft.name = "girl-avatar-large-bow-left";
  bowLeft.position.set(-0.33, 1.76, 0.34);
  bowLeft.scale.set(1.5, 0.75, 0.38);
  bowLeft.rotation.z = -0.45;
  group.add(bowLeft);

  const bowRight = bowLeft.clone();
  bowRight.name = "girl-avatar-large-bow-right";
  bowRight.position.x = -0.08;
  bowRight.rotation.z = 0.45;
  group.add(bowRight);

  const lip = prepareMesh(
    new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.22, 6, 12), makeupMaterial)
  );
  lip.name = "girl-avatar-pink-lips";
  lip.position.set(0, 1.25, 0.72);
  lip.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  lip.renderOrder = 20;
  group.add(lip);

  const leftLash = prepareMesh(
    new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.022, 0.018), lashMaterial)
  );
  leftLash.name = "girl-avatar-left-eyelash";
  leftLash.position.set(0.25, 1.48, 0.74);
  leftLash.rotation.z = -0.12;
  leftLash.renderOrder = 20;
  group.add(leftLash);

  const rightLash = leftLash.clone();
  rightLash.name = "girl-avatar-right-eyelash";
  rightLash.position.x = -0.25;
  rightLash.rotation.z = 0.12;
  group.add(rightLash);

  const earringGeometry = new THREE.TorusGeometry(0.075, 0.012, 8, 24);
  const leftEarring = prepareMesh(new THREE.Mesh(earringGeometry, accentMaterial));
  leftEarring.name = "girl-avatar-left-earring";
  leftEarring.position.set(0.62, 1.36, 0.18);
  leftEarring.rotation.y = Math.PI / 2;
  group.add(leftEarring);

  const rightEarring = leftEarring.clone();
  rightEarring.name = "girl-avatar-right-earring";
  rightEarring.position.x = -0.62;
  group.add(rightEarring);

  const skirt = prepareMesh(
    new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.78, 48, 1, true), accentMaterial)
  );
  skirt.name = "girl-avatar-dress-skirt";
  skirt.position.set(0, -0.05, 0.02);
  skirt.rotation.x = Math.PI;
  skirt.scale.set(1, 0.92, 0.82);
  group.add(skirt);

  return group;
}

export function applyGirlAvatarStyle(character: THREE.Object3D) {
  character.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;

    if (child.name.toLowerCase().includes("hair")) {
      child.material = hairMaterial;
    }

    if (child.name === "BODY.SHIRT") {
      child.material = shirtMaterial;
    }
  });

  const head =
    character.getObjectByName("spine006") ||
    character.getObjectByName("spine.006");

  if (!head || head.getObjectByName("girl-avatar-hair")) return;

  const longHair = createLongHair();
  longHair.position.set(0, 0.55, -0.03);
  longHair.rotation.set(-0.04, 0, 0);
  head.add(longHair);

  if (!character.getObjectByName("girl-avatar-root-features")) {
    character.add(createRootGirlFeatures());
  }
}
