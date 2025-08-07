import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// GLB Dosyasından At Modeli
function HorseModelGLB({ animationSpeed = 1 }) {
  const group = useRef();
  const [hovered, setHovered] = useState(false);
  const { scene } = useGLTF('/models/horse.glb');
  
  useFrame((state) => {
    if (group.current) {
      const time = state.clock.getElapsedTime() * animationSpeed;
      
      // Hafif yükseklik animasyonu
      group.current.position.y = Math.sin(time * 2) * 0.3;
      
      // Hover durumunda döndürme
      if (hovered) {
        group.current.rotation.y += 0.01;
      }
    }
  });

  return (
    <group 
      ref={group}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 0.6 : 0.5}
      position={[0, -2, 0]}
    >
      <primitive object={scene.clone()} />
      {/* Eski Türk Savaşçısı */}
      <TurkishWarrior />
    </group>
  );
}

// Eski Türk Savaşçısı Modeli (Göktürk/Hun Döneminden İlham)
function TurkishWarrior() {
  const group = useRef();
  
  useFrame((state) => {
    if (group.current) {
      const time = state.clock.getElapsedTime();
      // Hafif sallanma animasyonu (ata binmiş gibi)
      group.current.rotation.z = Math.sin(time * 2) * 0.02;
      group.current.rotation.x = Math.sin(time * 1.5) * 0.01;
    }
  });

  useEffect(() => {
    if (group.current) {
      const warrior = new THREE.Group();
      
      // Türk savaşçı vücudu (ağır zırh değil, hafif deri zırh)
      const bodyGeometry = new THREE.BoxGeometry(1.0, 1.4, 0.5);
      const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: '#654321', // Koyu kahverengi deri
        roughness: 0.8,
        metalness: 0.1
      });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      body.position.set(0, 1.8, 0); // Daha aşağıda - ata oturmuş pozisyon
      body.castShadow = true;
      warrior.add(body);
      
      // Sol kol
      const leftArmGeometry = new THREE.CylinderGeometry(0.08, 0.12, 0.8, 8);
      const armMaterial = new THREE.MeshStandardMaterial({ 
        color: '#D2B48C', // Ten rengi
        roughness: 0.8,
        metalness: 0.0
      });
      const leftArm = new THREE.Mesh(leftArmGeometry, armMaterial);
      leftArm.position.set(-0.6, 1.8, 0); // Sol kol
      leftArm.rotation.z = Math.PI / 6; // Yay tutma pozisyonu
      leftArm.castShadow = true;
      warrior.add(leftArm);
      
      // Sağ kol
      const rightArm = new THREE.Mesh(leftArmGeometry, armMaterial);
      rightArm.position.set(0.6, 1.8, 0); // Sağ kol
      rightArm.rotation.z = -Math.PI / 6; // Yay çekme pozisyonu
      rightArm.castShadow = true;
      warrior.add(rightArm);
      
      // Sol el
      const handGeometry = new THREE.SphereGeometry(0.08, 8, 8);
      const leftHand = new THREE.Mesh(handGeometry, armMaterial);
      leftHand.position.set(-0.8, 1.6, 0); // Sol el pozisyonu
      leftHand.castShadow = true;
      warrior.add(leftHand);
      
      // Sağ el
      const rightHand = new THREE.Mesh(handGeometry, armMaterial);
      rightHand.position.set(0.8, 1.6, 0); // Sağ el pozisyonu
      rightHand.castShadow = true;
      warrior.add(rightHand);
      
      // Türk savaşçı kafası
      const headGeometry = new THREE.SphereGeometry(0.35, 12, 12);
      const headMaterial = new THREE.MeshStandardMaterial({ 
        color: '#D2B48C', // Açık kahverengi ten
        roughness: 0.9,
        metalness: 0.0
      });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.set(0, 2.5, 0); // Vücuda göre ayarlandı
      head.castShadow = true;
      warrior.add(head);
      
      // Türk savaşçı başlığı (sivri börk/kalpak - gerçek Türk başlık tarzı)
      const hatGeometry = new THREE.ConeGeometry(0.4, 0.8, 8);
      const hatMaterial = new THREE.MeshStandardMaterial({ 
        color: '#8B4513', // Koyu kahverengi keçe
        roughness: 0.9,
        metalness: 0.0
      });
      const hat = new THREE.Mesh(hatGeometry, hatMaterial);
      hat.position.set(0, 2.9, 0); // Kafaya göre ayarlandı
      hat.castShadow = true;
      warrior.add(hat);
      
      // Geleneksel Türk yayı (elde tutuluyor)
      const bowGeometry = new THREE.TorusGeometry(0.6, 0.03, 6, 16, Math.PI * 1.2);
      const bowMaterial = new THREE.MeshStandardMaterial({ 
        color: '#8B4513', // Ahşap rengi
        roughness: 0.8,
        metalness: 0.1
      });
      const bow = new THREE.Mesh(bowGeometry, bowMaterial);
      bow.position.set(-0.9, 1.6, 0); // Sol elde tutuluyor
      bow.rotation.z = Math.PI / 4; // Yay tutma açısı
      bow.rotation.y = Math.PI / 6;
      bow.castShadow = true;
      warrior.add(bow);
      
      // Yay kirişi
      const stringGeometry = new THREE.CylinderGeometry(0.005, 0.005, 0.8, 6);
      const stringMaterial = new THREE.MeshStandardMaterial({ 
        color: '#F5DEB3', // Açık kahverengi kiriş
        roughness: 0.9,
        metalness: 0.0
      });
      const bowString = new THREE.Mesh(stringGeometry, stringMaterial);
      bowString.position.set(-0.9, 1.6, 0); // Yay ile aynı pozisyon
      bowString.rotation.z = Math.PI / 4;
      bowString.rotation.y = Math.PI / 6;
      bowString.castShadow = true;
      warrior.add(bowString);
      
      // Ok kılıfı (sadak)
      const quiverGeometry = new THREE.CylinderGeometry(0.12, 0.16, 1.0, 8);
      const quiverMaterial = new THREE.MeshStandardMaterial({ 
        color: '#654321',
        roughness: 0.7,
        metalness: 0.1
      });
      const quiver = new THREE.Mesh(quiverGeometry, quiverMaterial);
      quiver.position.set(-0.4, 2.3, -0.3); // Oturuş pozisyonuna göre ayarlandı
      quiver.rotation.z = -Math.PI / 8;
      quiver.castShadow = true;
      warrior.add(quiver);
      
      // Türk kılıcı (tek ağızlı, hafif kavisli)
      const swordGeometry = new THREE.BoxGeometry(0.07, 1.2, 0.12);
      const swordMaterial = new THREE.MeshStandardMaterial({ 
        color: '#E6E6FA', // Çelik rengi
        roughness: 0.1,
        metalness: 0.9
      });
      const sword = new THREE.Mesh(swordGeometry, swordMaterial);
      sword.position.set(0.5, 2.0, 0); // Oturuş pozisyonuna göre ayarlandı
      sword.rotation.z = Math.PI / 8;
      sword.castShadow = true;
      warrior.add(sword);
      
      // Kılıç kını
      const sheathGeometry = new THREE.BoxGeometry(0.11, 1.3, 0.14);
      const sheathMaterial = new THREE.MeshStandardMaterial({ 
        color: '#654321',
        roughness: 0.6,
        metalness: 0.2
      });
      const sheath = new THREE.Mesh(sheathGeometry, sheathMaterial);
      sheath.position.set(0.45, 2.0, 0); // Oturuş pozisyonuna göre ayarlandı
      sheath.rotation.z = Math.PI / 8;
      sheath.castShadow = true;
      warrior.add(sheath);
      
      // Küçük yuvarlak kalkan (Türk tarzı)
      const shieldGeometry = new THREE.CylinderGeometry(0.45, 0.45, 0.08, 12);
      const shieldMaterial = new THREE.MeshStandardMaterial({ 
        color: '#B8860B', // Bronz/sarı
        roughness: 0.4,
        metalness: 0.6
      });
      const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
      shield.position.set(-0.6, 1.5, 0); // Oturuş pozisyonuna göre ayarlandı
      shield.rotation.z = Math.PI / 2;
      shield.castShadow = true;
      warrior.add(shield);
      
      // Türk kaftan/cübbe (uzun deri üst giyim)
      const robeGeometry = new THREE.ConeGeometry(0.7, 1.1, 8);
      const robeMaterial = new THREE.MeshStandardMaterial({ 
        color: '#8B0000', // Koyu kırmızı
        roughness: 0.9,
        metalness: 0.0
      });
      const robe = new THREE.Mesh(robeGeometry, robeMaterial);
      robe.position.set(0, 1.3, -0.2); // Oturuş pozisyonuna göre ayarlandı
      robe.rotation.x = Math.PI;
      robe.castShadow = true;
      warrior.add(robe);
      
      // Türk kemer (önemli sembol)
      const beltGeometry = new THREE.BoxGeometry(1.1, 0.08, 0.55);
      const beltMaterial = new THREE.MeshStandardMaterial({ 
        color: '#DAA520', // Altın rengi
        roughness: 0.2,
        metalness: 0.8
      });
      const belt = new THREE.Mesh(beltGeometry, beltMaterial);
      belt.position.set(0, 1.5, 0); // Oturuş pozisyonuna göre ayarlandı
      belt.castShadow = true;
      warrior.add(belt);
      
      // At eğeri üzerinde oturuş pozisyonu için ayaklar
      const legGeometry = new THREE.CylinderGeometry(0.11, 0.14, 1.1, 8);
      const legMaterial = new THREE.MeshStandardMaterial({ 
        color: '#654321',
        roughness: 0.8,
        metalness: 0.1
      });
      
      // Sol bacak (ata binmiş pozisyon)
      const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
      leftLeg.position.set(-0.6, 1.0, 0.8); // Atın sol yanında, daha açık
      leftLeg.rotation.x = Math.PI / 4; // Ata binme açısı
      leftLeg.rotation.z = -Math.PI / 6; // Sol yana açık
      leftLeg.castShadow = true;
      warrior.add(leftLeg);
      
      // Sağ bacak (ata binmiş pozisyon)
      const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
      rightLeg.position.set(0.6, 1.0, 0.8); // Atın sağ yanında, daha açık
      rightLeg.rotation.x = Math.PI / 4; // Ata binme açısı
      rightLeg.rotation.z = Math.PI / 6; // Sağ yana açık
      rightLeg.castShadow = true;
      warrior.add(rightLeg);
      
      group.current.add(warrior);
    }
  }, []);

  return <group ref={group} position={[0, 7.5, 0]} />;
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
    <Canvas shadows camera={{ position: [8, 4, 8], fov: 50 }}>
      {/* Işıklandırma */}
      <ambientLight intensity={0.4} color="#DAA520" />
      
      <directionalLight
        position={[10, 10, 8]}
        intensity={1.0}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={30}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      <pointLight 
        position={[3, 6, 3]} 
        intensity={0.5} 
        color="#FFD700"
        distance={15}
        decay={2}
      />
      
      <Environment preset="sunset" />
      
      {/* 3D Model */}
      <HorseModelGLB animationSpeed={1} />
      
      {/* Zemin */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]}>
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
        minDistance={4}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 0, 0]}
        enableDamping={true}
        dampingFactor={0.05}
      />
    </Canvas>
  );
}

// GLB dosyasını önceden yükle
useGLTF.preload('/models/horse.glb');
