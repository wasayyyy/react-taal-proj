// src/ThreeScene.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function ThreeScene() {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const requestIdRef = useRef(null);

  // Setup scene once

  const width = mountRef.current.clientWidth;
  const height = mountRef.current.clientHeight;

  // Scene
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1a1a);
  scene.fog = new THREE.Fog(0x1a1a1a, 5, 20);
  sceneRef.current = scene;

  // Camera
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.set(3, 2, 5);
  cameraRef.current = camera;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mountRef.current.appendChild(renderer.domElement);
  rendererRef.current = renderer;

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(ambient);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(5, 10, 7);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  scene.add(dirLight);

  // Ground plane
  const planeGeo = new THREE.PlaneGeometry(20, 20);
  const planeMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
  const plane = new THREE.Mesh(planeGeo, planeMat);
  plane.rotation.x = -Math.PI / 2;
  plane.receiveShadow = true;
  scene.add(plane);

  // Cube
  const cubeGeo = new THREE.BoxGeometry();
  const cubeMat = new THREE.MeshStandardMaterial({ color: 0x44aa88 });
  const cube = new THREE.Mesh(cubeGeo, cubeMat);
  cube.position.set(-1.5, 0.5, 0);
  cube.castShadow = true;
  scene.add(cube);

  // Torus
  const torusGeo = new THREE.TorusKnotGeometry(0.5, 0.2, 128, 32);
  const torusMat = new THREE.MeshStandardMaterial({ color: 0xaa8844 });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(1.5, 0.5, 0);
  torus.castShadow = true;
  scene.add(torus);

  // Controls
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controlsRef.current = controls;

  // Resize handling
  const handleResize = () => {
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  window.addEventListener("resize", handleResize);

  // Cleanup
  return () => {
    cancelAnimationFrame(requestIdRef.current);
    window.removeEventListener("resize", handleResize);
    controls.dispose();
    renderer.dispose();
    mountRef.current.removeChild(renderer.domElement);
  };

  // Animation loop
  const animate = (time = 0) => {
    if (!sceneRef.current || !cameraRef.current || !rendererRef.current) return;

    const scene = sceneRef.current;
    const camera = cameraRef.current;
    const renderer = rendererRef.current;
    const controls = controlsRef.current;

    // Animate objects
    const cube = scene.children.find(
      (obj) => obj.geometry instanceof THREE.BoxGeometry
    );
    const torus = scene.children.find(
      (obj) => obj.geometry instanceof THREE.TorusKnotGeometry
    );

    if (cube && torus) {
      cube.rotation.x = time * 0.001;
      cube.rotation.y = time * 0.001;
      torus.rotation.x = -time * 0.0007;
      torus.rotation.y = -time * 0.0009;
    }

    // Update controls
    controls?.update();

    // Render scene
    renderer.render(scene, camera);

    requestIdRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    animate();
    return () => cancelAnimationFrame(requestIdRef.current);
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100vh" }} />;
}
