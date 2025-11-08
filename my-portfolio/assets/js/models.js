
function init3DScene(containerId, modelPath = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = ''; // clear
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.set(0, 1.2, 2.5);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  container.appendChild(renderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(3, 5, 2);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  if (modelPath) {
    const loader = new THREE.GLTFLoader();
    loader.load(modelPath, gltf => {
      scene.add(gltf.scene);
    }, undefined, function (err) {
      // fail silently (placeholder will show)
      console.warn('gltf load error', err);
    });
  } else {
    const geo = new THREE.TorusKnotGeometry(0.6, 0.18, 120, 32);
    const mat = new THREE.MeshStandardMaterial({ color: 0x165DFF, metalness: 0.4, roughness: 0.4 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
  }

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

window.addEventListener("load", () => {
  ["model1","model2","model3"].forEach((id, idx) => {
    const path = `assets/models/model${idx+1}.gltf`;
    init3DScene(id, path);
  });
});
