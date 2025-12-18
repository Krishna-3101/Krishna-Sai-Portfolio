import React, { useEffect, useRef, useState } from "react";

// Lightweight wrapper around the existing InteractiveNeuralBackground logic,
// adapted for this SPA (no Tailwind, React hooks only).

const InteractiveNeuralBackground = () => {
  const containerRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const loadThreeJS = async () => {
      try {
        setIsLoading(true);
        setHasError(false);

        await loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
        );
        await new Promise((resolve) => setTimeout(resolve, 100));
        await loadScript(
          "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"
        );
        await new Promise((resolve) => setTimeout(resolve, 100));
        initNeuralNetwork();
        setIsLoading(false);
      } catch (error) {
        setHasError(true);
        setIsLoading(false);
      }
    };

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        if (src.includes("three.min.js") && window.THREE) {
          resolve();
          return;
        }
        if (
          src.includes("OrbitControls") &&
          window.THREE &&
          window.THREE.OrbitControls
        ) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

    const initNeuralNetwork = () => {
      if (!window.THREE || !containerRef.current) {
        setHasError(true);
        return;
      }

      const THREE = window.THREE;
      if (!THREE.OrbitControls) {
        setHasError(true);
        return;
      }

      class NeuralNetwork3D {
        constructor() {
          this.container = containerRef.current;
          this.nodes = [];
          this.connections = [];
          this.mouseConnections = [];
          this.isMouseDown = false;
          this.mouse = new THREE.Vector2();
          this.raycaster = new THREE.Raycaster();
          this.intersectedNode = null;

          this.init();
          this.animate();
        }

        init() {
          this.setupScene();
          this.setupCamera();
          this.setupRenderer();
          this.setupControls();
          this.setupLights();
          this.createNodes();
          this.createConnections();
          this.setupEventListeners();
          this.handleResize();
        }

        setupScene() {
          this.scene = new THREE.Scene();
          this.scene.background = null;
          this.scene.fog = new THREE.Fog(0x000000, 30, 150);
        }

        setupCamera() {
          this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
          );
          this.camera.position.set(0, 0, 140);

          // Start further away and end at a comfortable distance
          this.initialCameraPosition = new THREE.Vector3(0, 0, 320);
          this.targetCameraPosition = new THREE.Vector3(0, 0, 120);
          this.camera.position.copy(this.initialCameraPosition);
          this.zoomAnimationProgress = 0;
          this.isZoomingIn = true;
        }

        setupRenderer() {
          this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
          });
          this.renderer.setSize(window.innerWidth, window.innerHeight);
          this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
          this.renderer.shadowMap.enabled = true;
          this.renderer.shadowMap.type = window.THREE.PCFSoftShadowMap;
          this.renderer.domElement.style.cursor = "grab";
          this.container.appendChild(this.renderer.domElement);
        }

        setupControls() {
          this.controls = new window.THREE.OrbitControls(
            this.camera,
            this.renderer.domElement
          );
          this.controls.enableDamping = true;
          this.controls.dampingFactor = 0.05;
          this.controls.screenSpacePanning = false;
          this.controls.minDistance = 20;
          this.controls.maxDistance = 150;
          this.controls.maxPolarAngle = Math.PI;
          this.controls.enableZoom = false;
          this.controls.enablePan = false;
          this.controls.enableRotate = true;
          this.controls.rotateSpeed = 0.5;
        }

        setupLights() {
          const ambientLight = new window.THREE.AmbientLight(0x404040, 0.5);
          this.scene.add(ambientLight);

          const directionalLight = new window.THREE.DirectionalLight(
            0x00ffd1,
            0.7
          );
          directionalLight.position.set(40, 60, 40);
          this.scene.add(directionalLight);

          const tealLight = new window.THREE.PointLight(0x00ffd1, 1.0, 80);
          tealLight.position.set(-30, 20, 40);
          this.scene.add(tealLight);

          const darkLight = new window.THREE.PointLight(0x00332a, 0.8, 90);
          darkLight.position.set(30, -30, -30);
          this.scene.add(darkLight);
        }

        createNodes() {
          const nodeCount = 180;
          // Slightly larger nodes for better visibility
          const nodeGeometry = new window.THREE.SphereGeometry(1.6, 18, 18);

          for (let i = 0; i < nodeCount; i++) {
            const nodeMaterial = new window.THREE.MeshPhongMaterial({
              color: 0x00ffd1,
              emissive: 0x007a5d,
              emissiveIntensity: 0.45,
              shininess: 120,
              transparent: true,
              opacity: 0.7,
            });

            const node = new window.THREE.Mesh(nodeGeometry, nodeMaterial);
            // Slightly wider spread so the network breathes but stays cohesive
            node.position.set(
              (Math.random() - 0.5) * 170,
              (Math.random() - 0.5) * 100,
              (Math.random() - 0.5) * 170
            );

            node.velocity = new window.THREE.Vector3(
              (Math.random() - 0.5) * 0.05,
              (Math.random() - 0.5) * 0.05,
              (Math.random() - 0.5) * 0.05
            );

            node.pulsePhase = Math.random() * Math.PI * 2;
            node.pulseSpeed = Math.random() * 0.02 + 0.01;
            node.originalScale = 1;
            node.connectionCount = 0;

            // Add a smaller, very soft radial glow around each node
            const glowGeometry = new window.THREE.SphereGeometry(2.2, 16, 16);
            const glowMaterial = new window.THREE.MeshBasicMaterial({
              color: 0x00ffd1,
              transparent: true,
              opacity: 0.08,
            });
            const glow = new window.THREE.Mesh(glowGeometry, glowMaterial);
            node.add(glow);
            node.glow = glow;

            this.nodes.push(node);
            this.scene.add(node);
          }
        }

        createConnections() {
          this.connections = [];
          for (let i = 0; i < this.nodes.length; i++) {
            const node = this.nodes[i];
            const maxConnections = Math.floor(Math.random() * 4) + 3;

            for (
              let j = i + 1;
              j < this.nodes.length && node.connectionCount < maxConnections;
              j++
            ) {
              const otherNode = this.nodes[j];
              const distance = node.position.distanceTo(otherNode.position);
              if (distance < 15 && otherNode.connectionCount < 5) {
                const connection = this.createConnection(node, otherNode, distance);
                this.connections.push(connection);
                node.connectionCount++;
                otherNode.connectionCount++;
              }
            }
          }
        }

        createConnection(fromNode, toNode, distance) {
          const points = [
            fromNode.position.clone(),
            toNode.position.clone(),
          ];
          const lineGeometry = new window.THREE.BufferGeometry().setFromPoints(
            points
          );
          const lineMaterial = new window.THREE.LineBasicMaterial({
            // Brighter, closer to white teal so lines stand out more
            color: 0xa5fff0,
            transparent: true,
            // High base opacity so connections are clearly visible
            opacity: 1.0,
          });
          const line = new window.THREE.Line(lineGeometry, lineMaterial);
          this.scene.add(line);
          return {
            line,
            from: fromNode,
            to: toNode,
            strength: 1 - distance / 15,
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.01 + 0.005,
          };
        }

        setupEventListeners() {
          window.addEventListener("resize", () => this.handleResize());
          this.renderer.domElement.addEventListener("mousemove", (e) =>
            this.handleMouseMove(e)
          );
        }

        handleResize() {
          this.camera.aspect = window.innerWidth / window.innerHeight;
          this.camera.updateProjectionMatrix();
          this.renderer.setSize(window.innerWidth, window.innerHeight);
        }

        handleMouseMove(e) {
          this.updateMousePosition(e);
          this.updateIntersectedNode();
        }

        updateMousePosition(e) {
          this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
          this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        }

        updateIntersectedNode() {
          this.raycaster.setFromCamera(this.mouse, this.camera);
          const intersects = this.raycaster.intersectObjects(this.nodes);
          if (intersects.length > 0) {
            this.intersectedNode = intersects[0].object;
            this.intersectedNode.material.emissiveIntensity = 1.1;
            this.intersectedNode.scale.setScalar(1.3);
          } else if (this.intersectedNode) {
            this.intersectedNode.material.emissiveIntensity = 0.45;
            this.intersectedNode.scale.setScalar(1);
            this.intersectedNode = null;
          }
        }

        updateNodes() {
          this.nodes.forEach((node) => {
            node.position.add(node.velocity);
            // Bounds tuned to match the new spread
            const bounds = 110;
            if (Math.abs(node.position.x) > bounds) node.velocity.x *= -1;
            if (Math.abs(node.position.y) > bounds) node.velocity.y *= -1;
            if (Math.abs(node.position.z) > bounds) node.velocity.z *= -1;
            node.position.x = Math.max(-bounds, Math.min(bounds, node.position.x));
            node.position.y = Math.max(-bounds, Math.min(bounds, node.position.y));
            node.position.z = Math.max(-bounds, Math.min(bounds, node.position.z));

            if (node !== this.intersectedNode) {
              node.pulsePhase += node.pulseSpeed;
              const pulse = Math.sin(node.pulsePhase) * 0.12 + 0.88;
              node.scale.setScalar(node.originalScale * pulse);
            }
          });
        }

        updateConnections() {
          this.connections.forEach((connection) => {
            connection.pulsePhase += connection.pulseSpeed;
            const pulse = Math.sin(connection.pulsePhase) * 0.2 + 0.9;
            // Stronger floor and peak so lines stay bright
            const base = 0.7;
            connection.line.material.opacity =
              Math.min(1, (base + pulse * 0.7) * connection.strength);
            const points = [
              connection.from.position.clone(),
              connection.to.position.clone(),
            ];
            connection.line.geometry.setFromPoints(points);
          });
        }

        animate() {
          requestAnimationFrame(() => this.animate());
          this.updateNodes();
          this.updateConnections();
          this.updateCameraZoom();
          this.controls.update();
          this.renderer.render(this.scene, this.camera);
        }

        updateCameraZoom() {
          if (this.isZoomingIn && this.zoomAnimationProgress < 1) {
            this.zoomAnimationProgress += 0.02;
            const easeOut = 1 - Math.pow(1 - this.zoomAnimationProgress, 3);
            this.camera.position.lerpVectors(
              this.initialCameraPosition,
              this.targetCameraPosition,
              easeOut
            );
            if (this.zoomAnimationProgress >= 1) {
              this.isZoomingIn = false;
              this.camera.position.copy(this.targetCameraPosition);
              this.controls.target.set(0, 0, 0);
            }
          }
        }
      }

      // eslint-disable-next-line no-new
      new NeuralNetwork3D();
    };

    loadThreeJS();
  }, []);

  return (
    <div
      ref={containerRef}
      className="neural-bg"
      aria-hidden="true"
    >
      {hasError && <div className="neural-bg__fallback" />}
      {isLoading && (
        <div className="neural-bg__loader">
          <div className="neural-bg__spinner" />
        </div>
      )}
    </div>
  );
};

export default InteractiveNeuralBackground;


