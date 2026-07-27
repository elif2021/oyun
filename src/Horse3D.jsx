import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

// GLB At Modeli Bileşeni
function GLBHorseModel({ animationSpeed = 1 }) {
  const group = useRef();
  const [hovered, setHovered] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  
  try {
    // GLB dosyasını yükle
    const { scene, animations } = useGLTF('/models/horse.glb');
    const { actions, mixer } = useAnimations(animations, group);

    useEffect(() => {
      if (scene) {
        // GLB modelini klonla
        const clonedScene = scene.clone();
        
        // Model boyutunu otomatik ayarla
        const box = new THREE.Box3().setFromObject(clonedScene);
        const size = box.getSize(new THREE.Vector3());
        const maxDimension = Math.max(size.x, size.y, size.z);
        const targetSize = 3; // Hedef boyut
        const scale = targetSize / maxDimension;
        
        clonedScene.scale.setScalar(scale);
        
        // Materyal ayarları
        clonedScene.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            
            if (child.material) {
              child.material.roughness = child.material.roughness || 0.7;
              child.material.metalness = child.material.metalness || 0.1;
            }
          }
        });
        
        // Grubu temizle ve yeni modeli ekle
        while (group.current?.children.length > 0) {
          group.current.remove(group.current.children[0]);
        }
        
        if (group.current) {
          group.current.add(clonedScene);
          setModelLoaded(true);
        }
        
        // Animasyonları başlat
        if (actions) {
          Object.keys(actions).forEach((key) => {
            const action = actions[key];
            if (action) {
              action.play();
              action.timeScale = animationSpeed;
            }
          });
        }
      }
    }, [scene, actions, animationSpeed]);

    useFrame((state) => {
      if (group.current && mixer && modelLoaded) {
        const time = state.clock.getElapsedTime();
        
        // Animasyon mixer'ını güncelle
        mixer.update(state.clock.getDelta());
        
        // Hafif galop hareketi ekle
        group.current.position.y = Math.sin(time * 2) * 0.1 - 2.5;
        group.current.rotation.z = Math.sin(time * 2) * 0.02;
        
        // Fare üzerine geldiğinde yavaş döndürme
        if (hovered) {
          group.current.rotation.y += 0.005;
        }
      }
    });

    return (
      <group 
        ref={group}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1.0}
        position={[0, 0, 0]}
      />
    );
  } catch (error) {
    console.error('GLB model yüklenemedi:', error);
    return null; // GLB yüklenemezse hiçbir şey gösterme
  }
}

// Fallback: Basit 3D model
function FallbackHorseModel({ animationSpeed = 1 }) {
  const group = useRef();
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (group.current) {
      const time = state.clock.getElapsedTime() * animationSpeed;
      
      group.current.position.y = Math.sin(time * 3) * 0.15 - 2.8;
      group.current.rotation.z = Math.sin(time * 3) * 0.06;
      
      if (hovered) {
        group.current.rotation.y += 0.005;
      }
    }
  });

  useEffect(() => {
    if (group.current) {
      const horse = new THREE.Group();
      
      // Basit at vücudu
      const bodyGeometry = new THREE.SphereGeometry(1, 16, 12);
      bodyGeometry.scale(1.8, 0.8, 1.2);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: '#8B4513',
        roughness: 0.7,
        metalness: 0.1
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.set(0, 1.2, 0);
      horse.add(body);
      
      // At kafası
      const headGeometry = new THREE.SphereGeometry(0.5, 12, 10);
      headGeometry.scale(2.2, 1, 0.8);
      const headMaterial = new THREE.MeshStandardMaterial({ 
        color: '#A0522D',
        roughness: 0.6,
        metalness: 0.1
      });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.set(2.5, 1.8, 0);
      horse.add(head);
      
      // Bacaklar
      const legGeometry = new THREE.CylinderGeometry(0.12, 0.18, 2, 8);
      const legMaterial = new THREE.MeshStandardMaterial({ 
        color: '#654321',
        roughness: 0.7,
        metalness: 0.1
      });
      
      const legPositions = [
        [1.2, 0.5, 0.8],
        [1.2, 0.5, -0.8],
        [-1.0, 0.5, 0.8],
        [-1.0, 0.5, -0.8]
      ];
      
      legPositions.forEach(([x, y, z]) => {
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(x, y, z);
        horse.add(leg);
      });
      
      group.current.add(horse);
    }
  }, []);

  return (
    <group 
      ref={group}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 0.4 : 0.35}
    />
  );
}

// Ana bileşen - Sadece GLB At Modeli
function HorseModel({ animationSpeed = 1 }) {
  const [glbError, setGlbError] = useState(false);
  
  return (
    <React.Suspense fallback={
      <mesh position={[0, -2, 0]}>
        <boxGeometry args={[1, 0.5, 0.5]} />
        <meshStandardMaterial color="#8B4513" />
        <meshBasicMaterial attach="material" color="#DAA520">
          <primitive object={new THREE.TextGeometry('Yükleniyor...', { size: 0.1 })} />
        </meshBasicMaterial>
      </mesh>
    }>
      <React.ErrorBoundary 
        fallback={
          <mesh position={[0, -2, 0]}>
            <boxGeometry args={[2, 1, 1]} />
            <meshStandardMaterial color="#FF6B6B" />
          </mesh>
        }
        onError={() => setGlbError(true)}
      >
        <GLBHorseModel animationSpeed={animationSpeed} />
      </React.ErrorBoundary>
    </React.Suspense>
  );
}

// Savaşçı 3D Modeli
function WarriorModel() {
  const group = useRef();
  
  useFrame((state) => {
    if (group.current) {
      const time = state.clock.getElapsedTime();
      
      group.current.position.y = Math.sin(time * 3) * 0.08 + 0.5;
      group.current.rotation.z = Math.sin(time * 3) * 0.02;
    }
  });

  useEffect(() => {
    if (group.current) {
      const warrior = new THREE.Group();
      
      // Savaşçı gövdesi
      const bodyGeometry = new THREE.BoxGeometry(0.3, 0.6, 0.25);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: '#C0C0C0',
        roughness: 0.3,
        metalness: 0.7
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      warrior.add(body);
      
      // Miğfer
      const helmetGeometry = new THREE.SphereGeometry(0.2, 12, 12);
      const helmetMaterial = new THREE.MeshStandardMaterial({ 
        color: '#DAA520',
        roughness: 0.1,
        metalness: 0.9
      });
      const helmet = new THREE.Mesh(helmetGeometry, helmetMaterial);
      helmet.position.y = 0.4;
      warrior.add(helmet);
      
      // Kılıç
      const swordGeometry = new THREE.BoxGeometry(0.03, 1.0, 0.06);
      const swordMaterial = new THREE.MeshStandardMaterial({ 
        color: '#E6E6FA',
        roughness: 0.0,
        metalness: 1.0
      });
      const sword = new THREE.Mesh(swordGeometry, swordMaterial);
      sword.position.set(0.4, 0.25, 0);
      sword.rotation.z = Math.PI / 4;
      warrior.add(sword);
      
      // Kalkan
      const shieldGeometry = new THREE.CylinderGeometry(0.3, 0.3, 0.08, 12);
      const shieldMaterial = new THREE.MeshStandardMaterial({ 
        color: '#8B4513',
        roughness: 0.6,
        metalness: 0.2
      });
      const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
      shield.position.set(-0.4, 0.15, 0);
      shield.rotation.z = Math.PI / 2;
      warrior.add(shield);
      
      group.current.add(warrior);
    }
  }, []);

  return <group ref={group} />;
}

// Ana 3D Sahne Bileşeni
export default function Horse3D() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-indicator">
        <div className="loading-spinner"></div>
        <div>3D Model Yükleniyor...</div>
      </div>
    );
  }

  return (
    <Canvas shadows camera={{ position: [5, 3, 5], fov: 60 }}>
      {/* Gelişmiş Işıklandırma */}
      <ambientLight intensity={0.5} color="#DAA520" />
      
      <directionalLight
        position={[10, 10, 8]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      <directionalLight
        position={[-8, 5, -8]}
        intensity={0.4}
        color="#87CEEB"
      />
      
      <pointLight 
        position={[3, 6, 3]} 
        intensity={0.7} 
        color="#FFD700"
        distance={15}
        decay={2}
      />
      
      <Environment preset="sunset" />
      
      {/* GLB At Modeli */}
      <HorseModel animationSpeed={1} />
      <WarriorModel />
      
      {/* Zemin */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial 
          color="#654321" 
          roughness={0.9}
        />
      </mesh>
      
      {/* Kontroller */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        minDistance={3}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </Canvas>
  );
}
