import React, { useRef, useEffect, useState } from 'react';
import { Stage, Layer, Group, Rect, Circle, Line, Path, Text, RegularPolygon } from 'react-konva';
import { useSpring, animated } from '@react-spring/konva';

const WarRobotKonva = ({ 
  color = "#00d4ff", 
  weapon = "laser", 
  powerLevel = "normal",
  strength = 50,
  speed = 50,
  armor = 50,
  energy = 50,
  size = 160 
}) => {
  const stageRef = useRef();
  const [time, setTime] = useState(0);

  // Real-time animasyon döngüsü
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => prev + 0.016); // 60fps
    }, 16);
    return () => clearInterval(timer);
  }, []);

  // Floating animasyon
  const floatingAnimation = useSpring({
    y: Math.sin(time * 2) * 3,
    config: { tension: 200, friction: 20 },
    loop: true
  });

  // Renk hesaplamaları
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHex = (r, g, b) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  const getDarkerColor = (hex, percent) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    return rgbToHex(
      Math.max(0, Math.floor(rgb.r * (100 - percent) / 100)),
      Math.max(0, Math.floor(rgb.g * (100 - percent) / 100)),
      Math.max(0, Math.floor(rgb.b * (100 - percent) / 100))
    );
  };

  const getLighterColor = (hex, percent) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    return rgbToHex(
      Math.min(255, Math.floor(rgb.r * (100 + percent) / 100)),
      Math.min(255, Math.floor(rgb.g * (100 + percent) / 100)),
      Math.min(255, Math.floor(rgb.b * (100 + percent) / 100))
    );
  };

  const darkColor = getDarkerColor(color, 40);
  const lightColor = getLighterColor(color, 30);
  const metalColor = "#c0c0c0";
  const darkMetal = "#606060";

  // Güç seviyesi efektleri
  const getPowerEffects = () => {
    switch(powerLevel) {
      case 'weak': return { particles: 0, glow: 2, lightning: 0 };
      case 'normal': return { particles: 4, glow: 4, lightning: 0 };
      case 'strong': return { particles: 8, glow: 6, lightning: 2 };
      case 'legendary': return { particles: 16, glow: 10, lightning: 6 };
      default: return { particles: 4, glow: 4, lightning: 0 };
    }
  };

  const effects = getPowerEffects();

  // PROFESYONEL SAVAŞ ROBOTU TASARIMI
  const AnimatedGroup = animated(Group);

  // Gelişmiş Mech Robot Gövdesi
  const renderMechBody = () => (
    <Group>
      {/* Ana Torso - Armored */}
      <Rect
        x={40}
        y={50}
        width={40}
        height={50}
        cornerRadius={5}
        fill={metalColor}
        stroke={darkMetal}
        strokeWidth={3}
        shadowColor={darkColor}
        shadowBlur={8}
        shadowOpacity={0.6}
      />
      
      {/* Armor Plating */}
      <Rect x={42} y={52} width={36} height={12} cornerRadius={3} fill={darkColor} />
      <Rect x={42} y={67} width={36} height={12} cornerRadius={3} fill={darkColor} />
      <Rect x={42} y={82} width={36} height={12} cornerRadius={3} fill={darkColor} />
      
      {/* Göğüs Enerji Reaktörü */}
      <Circle
        x={60}
        y={75}
        radius={8 + Math.sin(time * 4) * 2}
        fill={color}
        opacity={0.8 + Math.sin(time * 3) * 0.2}
        shadowColor={color}
        shadowBlur={15}
        shadowOpacity={0.9}
      />
      
      {/* Reaktör İç Halkası */}
      <Circle
        x={60}
        y={75}
        radius={5}
        stroke={lightColor}
        strokeWidth={2}
        opacity={0.6}
        rotation={time * 120}
      />
      
      {/* Ventilation Lines */}
      {[...Array(6)].map((_, i) => (
        <Line
          key={i}
          points={[44, 55 + i * 4, 76, 55 + i * 4]}
          stroke={darkMetal}
          strokeWidth={1}
          opacity={0.7}
        />
      ))}
    </Group>
  );

  // Gelişmiş Mech Kafa
  const renderMechHead = () => (
    <Group>
      {/* Ana Kafa Yapısı */}
      <Rect
        x={45}
        y={20}
        width={30}
        height={28}
        cornerRadius={8}
        fill={metalColor}
        stroke={darkMetal}
        strokeWidth={3}
      />
      
      {/* Visor/Helmet */}
      <Rect
        x={47}
        y={22}
        width={26}
        height={15}
        cornerRadius={6}
        fill="#111111"
        stroke={color}
        strokeWidth={2}
      />
      
      {/* HUD Display Lines */}
      <Line points={[50, 26, 70, 26]} stroke={color} strokeWidth={1} opacity={0.8} />
      <Line points={[50, 29, 65, 29]} stroke={color} strokeWidth={1} opacity={0.6} />
      <Line points={[50, 32, 68, 32]} stroke={color} strokeWidth={1} opacity={0.7} />
      
      {/* Glowing Eyes */}
      <Circle
        x={54}
        y={29}
        radius={3}
        fill={lightColor}
        shadowColor={lightColor}
        shadowBlur={8}
        shadowOpacity={0.9}
        opacity={0.8 + Math.sin(time * 5) * 0.2}
      />
      <Circle
        x={66}
        y={29}
        radius={3}
        fill={lightColor}
        shadowColor={lightColor}
        shadowBlur={8}
        shadowOpacity={0.9}
        opacity={0.8 + Math.sin(time * 5) * 0.2}
      />
      
      {/* Antennae */}
      <Line points={[52, 20, 50, 15]} stroke={color} strokeWidth={2} />
      <Line points={[68, 20, 70, 15]} stroke={color} strokeWidth={2} />
      <Circle x={50} y={15} radius={2} fill={lightColor} opacity={0.8} />
      <Circle x={70} y={15} radius={2} fill={lightColor} opacity={0.8} />
    </Group>
  );

  // Gelişmiş Mech Kollar
  const renderMechArms = () => {
    // Plazma silahı için özel atış hareketi - silah ile senkronize
    const throwCycle = weapon === 'plasma' ? Math.sin(time * 2) : 0;
    const throwingMotion = throwCycle * -10; // Kol yönünü ters çevir ki plazma ile aynı yönde gitsin
    
    return (
      <Group>
        {/* Sol Kol */}
        <Group>
          {/* Upper Arm */}
          <Rect x={20} y={55} width={20} height={15} cornerRadius={7} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
          {/* Elbow Joint */}
          <Circle x={30} y={70} r={5} fill={darkMetal} stroke={color} strokeWidth={1} />
          {/* Lower Arm */}
          <Rect x={22} y={75} width={16} height={20} cornerRadius={5} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
          {/* Hand/Weapon Mount */}
          <Circle x={30} y={98} r={8} fill={darkColor} stroke={color} strokeWidth={2} />
        </Group>
        
        {/* Sağ Kol - Plazma Atış Hareketi (Sadece Alt Kol Hareket Eder) */}
        <Group>
          {/* Upper Arm - Sabit */}
          <Rect x={80} y={55} width={20} height={15} cornerRadius={7} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
          {/* Elbow Joint - Sabit */}
          <Circle x={90} y={70} r={5} fill={darkMetal} stroke={color} strokeWidth={1} />
          
          {/* Lower Arm - Atış Hareketi */}
          <Group 
            x={90} y={70}
            rotation={throwingMotion} // Plazma ile senkronize yön
          >
            {/* Alt kol elbow joint'ten başlayarak aşağı doğru */}
            <Rect x={-8} y={5} width={16} height={20} cornerRadius={5} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
            {/* Hand/Weapon Mount */}
            <Circle x={0} y={28} r={8} fill={darkColor} stroke={color} strokeWidth={2} />
            
            {/* Plazma Silahı İçin Özel Hareket Efekti */}
            {weapon === 'plasma' && (
              <Group>
                {/* Atış çizgileri - Alt kolun pozisyonuna göre ayarlandı */}
                <Line 
                  points={[-5, 20, 0, 15]} 
                  stroke={color} 
                  strokeWidth={2} 
                  opacity={0.5 + Math.sin(time * 8) * 0.3}
                />
                <Line 
                  points={[5, 20, 0, 15]} 
                  stroke={lightColor} 
                  strokeWidth={1} 
                  opacity={0.4 + Math.sin(time * 6) * 0.4}
                />
              </Group>
            )}
          </Group>
        </Group>
      </Group>
    );
  };

  // Gelişmiş Mech Bacaklar
  const renderMechLegs = () => (
    <Group>
      {/* Sol Bacak */}
      <Group>
        {/* Upper Leg */}
        <Rect x={45} y={100} width={12} height={25} cornerRadius={6} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
        {/* Knee Joint */}
        <Circle x={51} y={125} r={4} fill={darkMetal} stroke={color} strokeWidth={1} />
        {/* Lower Leg */}
        <Rect x={47} y={129} width={8} height={20} cornerRadius={4} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
        {/* Foot */}
        <Rect x={43} y={149} width={16} height={8} cornerRadius={4} fill={darkColor} stroke={color} strokeWidth={2} />
      </Group>
      
      {/* Sağ Bacak */}
      <Group>
        {/* Upper Leg */}
        <Rect x={63} y={100} width={12} height={25} cornerRadius={6} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
        {/* Knee Joint */}
        <Circle x={69} y={125} r={4} fill={darkMetal} stroke={color} strokeWidth={1} />
        {/* Lower Leg */}
        <Rect x={65} y={129} width={8} height={20} cornerRadius={4} fill={metalColor} stroke={darkMetal} strokeWidth={2} />
        {/* Foot */}
        <Rect x={61} y={149} width={16} height={8} cornerRadius={4} fill={darkColor} stroke={color} strokeWidth={2} />
      </Group>
    </Group>
  );

  // Profesyonel Silah Sistemi
  const renderWarWeapon = () => {
    switch(weapon) {
      case 'laser':
        return (
          <Group x={100} y={90}>
            {/* Heavy Laser Cannon */}
            <Rect x={0} y={0} width={25} height={10} cornerRadius={5} fill={darkMetal} stroke={color} strokeWidth={2} />
            <Rect x={25} y={2} width={15} height={6} cornerRadius={3} fill="#333" />
            
            {/* Laser Beam */}
            <Line 
              points={[40, 5, 60, 5]} 
              stroke="#ff0000" 
              strokeWidth={4 + Math.sin(time * 10) * 2} 
              opacity={0.7 + Math.sin(time * 8) * 0.3}
              shadowColor="#ff0000"
              shadowBlur={10}
              shadowOpacity={0.8}
            />
            
            {/* Targeting System */}
            <Circle x={15} y={5} r={4} stroke={lightColor} strokeWidth={1} opacity={0.8} />
            <Line points={[13, 5, 17, 5]} stroke={lightColor} strokeWidth={1} />
            <Line points={[15, 3, 15, 7]} stroke={lightColor} strokeWidth={1} />
          </Group>
        );

      case 'plasma':
        // Kol ile tamamen senkronize hareket
        const throwCycle = Math.sin(time * 2); // Kol ile aynı cycle
        const isWindingUp = throwCycle < 0; // Geri çekme fazı
        const isThrowing = throwCycle > 0; // Atış fazı
        
        // Kol hareketi ile aynı hesaplama - orijinal değerler
        let weaponMovement, weaponIntensity;
        
        if (isWindingUp) {
          // Geri çekme fazı
          weaponMovement = throwCycle * 8; // Orijinal yön (geri: -8 ile 0 arası)
          weaponIntensity = Math.abs(throwCycle) * 0.3; // Enerji yükleme
        } else {
          // Atış fazı
          weaponMovement = throwCycle * 25; // Orijinal yön (ileri: 0 ile 25 arası)
          weaponIntensity = throwCycle * 0.8; // Maksimum enerji
        }
        
        return (
          <Group 
            x={82 + weaponMovement} // Kol ile aynı hareket
            y={90 - Math.abs(weaponMovement) * 0.15} // Yukarı kaldırma hareketi
            rotation={weaponMovement * 0.4} // Orijinal rotasyon yönü
          >
            {/* Plazma Top Launcher Ana Gövde */}
            <Rect x={0} y={0} width={25} height={18} cornerRadius={9} fill={darkMetal} stroke={color} strokeWidth={2} />
            <Rect x={2} y={2} width={21} height={14} cornerRadius={7} fill="#1a1a1a" />
            
            {/* Launcher Namlu */}
            <Rect x={25} y={6} width={8} height={6} cornerRadius={3} fill={darkMetal} stroke={color} strokeWidth={1} />
            <Circle x={29} y={9} r={2} fill="#111" />
            
            {/* Ana Plazma Topu - Launcher ile birlikte sabit pozisyon */}
            <Group 
              x={38} // Sabit pozisyon - launcher içinde
              y={9}
              scaleX={1 + weaponIntensity * 0.15} // Enerji yoğunluğuna göre büyür
              scaleY={1 + weaponIntensity * 0.15}
            >
              {/* Ana Top Gövdesi */}
              <Circle 
                x={0} y={0} 
                r={5 + Math.sin(time * 6) * 1 + weaponIntensity * 2} // Enerji arttıkça büyür
                fill={color} 
                opacity={0.9 + Math.sin(time * 4) * 0.1 + weaponIntensity * 0.2}
                shadowColor={color}
                shadowBlur={12 + weaponIntensity * 15} // Daha güçlü glow
                shadowOpacity={0.9}
              />
              
              {/* İç Enerji Çekirdeği - Enerji Yükleme */}
              <Circle 
                x={0} y={0} 
                r={3 + Math.sin(time * 8) * 0.5 + weaponIntensity * 1.5} 
                fill={lightColor} 
                opacity={0.8 + Math.sin(time * 5) * 0.2 + weaponIntensity * 0.2}
              />
              
              {/* Top İç Parlaması - Atış Gücü */}
              <Circle 
                x={0} y={0} 
                r={1.5 + Math.sin(time * 10) * 0.5 + weaponIntensity * 1} 
                fill="#ffffff" 
                opacity={0.9 + Math.sin(time * 7) * 0.1 + weaponIntensity * 0.3}
              />
              
              {/* Elektrik Çizgileri - Enerji Durumuna Göre */}
              <Line 
                points={[-2, -1, 0, 0, -2, 1]} 
                stroke={lightColor} 
                strokeWidth={1 + weaponIntensity * 2} 
                opacity={0.5 + Math.sin(time * 15) * 0.4 + weaponIntensity * 0.5}
              />
              <Line 
                points={[2, -1, 0, 0, 2, 1]} 
                stroke={lightColor} 
                strokeWidth={1 + weaponIntensity * 2} 
                opacity={0.5 + Math.sin(time * 12) * 0.4 + weaponIntensity * 0.5}
              />
              
              {/* Dönen Enerji Halkası - Enerji Durumuna Göre */}
              <Circle 
                x={0} y={0} 
                r={6 + weaponIntensity * 3} 
                stroke={color} 
                strokeWidth={1 + weaponIntensity * 1.5} 
                opacity={0.4 + Math.sin(time * 3) * 0.3 + weaponIntensity * 0.4}
                rotation={time * (120 + weaponIntensity * 50)} // Enerji arttıkça hızlanır
                dash={[2, 2]}
              />
            </Group>
            
            {/* Plazma Işın Saçılması - Launcher ile sabit pozisyon */}
            <Group opacity={0.8 + weaponIntensity * 0.2}>
              {/* Ana Işın Demetleri - Sabit pozisyon */}
              <Line 
                points={[
                  43, 
                  9, 
                  60 + Math.sin(time * 8) * 3, 
                  7
                ]} 
                stroke={lightColor} 
                strokeWidth={2 + weaponIntensity * 3} 
                opacity={0.5 + Math.sin(time * 10) * 0.3 + weaponIntensity * 0.5}
              />
              <Line 
                points={[
                  43, 
                  9, 
                  60 + Math.sin(time * 6) * 4, 
                  11
                ]} 
                stroke={color} 
                strokeWidth={2 + weaponIntensity * 3} 
                opacity={0.5 + Math.sin(time * 12) * 0.3 + weaponIntensity * 0.5}
              />
              <Line 
                points={[
                  43, 
                  9, 
                  65 + Math.sin(time * 15) * 5, 
                  9
                ]} 
                stroke="#ffffff" 
                strokeWidth={3 + weaponIntensity * 4} 
                opacity={0.6 + Math.sin(time * 18) * 0.4 + weaponIntensity * 0.6}
              />
              
              {/* Yan Işınlar */}
              <Line 
                points={[43, 9, 55, 4]} 
                stroke={lightColor} 
                strokeWidth={1} 
                opacity={0.3 + Math.sin(time * 8) * 0.3}
              />
              <Line 
                points={[43, 9, 55, 14]} 
                stroke={lightColor} 
                strokeWidth={1} 
                opacity={0.3 + Math.sin(time * 6) * 0.3}
              />
              
              {/* Işın Parçacıkları - Hareket Eden */}
              {[...Array(5)].map((_, i) => {
                const particleX = 45 + (time * 20 + i * 5) % 25;
                const particleY = 9 + Math.sin(time * (4 + i) + i) * 2;
                
                return (
                  <Circle
                    key={i}
                    x={particleX}
                    y={particleY}
                    radius={0.8 + Math.sin(time * (6 + i)) * 0.3}
                    fill={i % 2 === 0 ? lightColor : "#ffffff"}
                    opacity={0.5 + Math.sin(time * (8 + i)) * 0.4}
                  />
                );
              })}
            </Group>
            
            {/* Plazma Şarj Göstergeleri */}
            <Rect x={4} y={4} width={16} height={3} cornerRadius={1.5} fill="#333" />
            <Rect 
              x={5} y={4.5} 
              width={energy * 0.14} 
              height={2} 
              cornerRadius={1} 
              fill={color} 
              opacity={0.8 + Math.sin(time * 6) * 0.2}
            />
            
            <Rect x={4} y={11} width={16} height={3} cornerRadius={1.5} fill="#333" />
            <Rect 
              x={5} y={11.5} 
              width={energy * 0.14} 
              height={2} 
              cornerRadius={1} 
              fill={lightColor} 
              opacity={0.6 + Math.sin(time * 4) * 0.3}
            />
            
            {/* Cooling System Vents */}
            <Line points={[6, 1, 6, 17]} stroke={darkMetal} strokeWidth={1} opacity={0.6} />
            <Line points={[9, 1, 9, 17]} stroke={darkMetal} strokeWidth={1} opacity={0.6} />
            <Line points={[12, 1, 12, 17]} stroke={darkMetal} strokeWidth={1} opacity={0.6} />
            
            {/* Plazma Glow Efekti */}
            <Circle 
              x={38} y={9} 
              r={8 + Math.sin(time * 3) * 2} 
              fill={color} 
              opacity={0.2 + Math.sin(time * 4) * 0.1}
              shadowColor={color}
              shadowBlur={20}
              shadowOpacity={0.6}
            />
          </Group>
        );

      case 'missile':
        return (
          <Group x={85} y={85}>
            {/* Missile Pod */}
            <Rect x={0} y={0} width={20} height={15} cornerRadius={7} fill={darkMetal} stroke={color} strokeWidth={2} />
            
            {/* Missiles */}
            <Circle x={5} y={5} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            <Circle x={10} y={5} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            <Circle x={15} y={5} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            <Circle x={5} y={10} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            <Circle x={10} y={10} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            <Circle x={15} y={10} r={2} fill="#333" stroke="#ff0000" strokeWidth={1} />
            
            {/* Lock-on Indicators */}
            {[...Array(3)].map((_, i) => (
              <Circle
                key={i}
                x={25 + i * 8}
                y={7}
                r={3}
                stroke={lightColor}
                strokeWidth={1}
                opacity={0.5 + Math.sin(time * (3 + i)) * 0.4}
              />
            ))}
          </Group>
        );

      case 'sword':
        return (
          <Group x={90} y={70} rotation={-30}>
            {/* Energy Sword Hilt */}
            <Rect x={0} y={20} width={6} height={15} cornerRadius={3} fill={darkMetal} stroke={color} strokeWidth={2} />
            
            {/* Energy Blade */}
            <Rect 
              x={1} y={0} 
              width={4} height={20} 
              cornerRadius={2} 
              fill={color} 
              opacity={0.8 + Math.sin(time * 6) * 0.2}
              shadowColor={color}
              shadowBlur={8}
              shadowOpacity={0.9}
            />
            
            {/* Blade Core */}
            <Rect x={2} y={0} width={2} height={20} cornerRadius={1} fill="#ffffff" opacity={0.9} />
            
            {/* Energy Particles */}
            {[...Array(5)].map((_, i) => (
              <Circle
                key={i}
                x={3}
                y={2 + i * 4 + Math.sin(time * 5 + i) * 1}
                r={0.5}
                fill={lightColor}
                opacity={0.6 + Math.sin(time * 4 + i) * 0.3}
              />
            ))}
          </Group>
        );

      case 'cannon':
        return (
          <Group x={80} y={85}>
            {/* Heavy Artillery Cannon */}
            <Rect x={0} y={0} width={30} height={15} cornerRadius={7} fill={darkMetal} stroke={color} strokeWidth={3} />
            <Rect x={2} y={2} width={26} height={11} cornerRadius={5} fill="#333" />
            
            {/* Barrel */}
            <Circle x={32} y={7} r={10} fill={darkMetal} stroke={color} strokeWidth={2} />
            <Circle x={32} y={7} r={6} fill="#000" />
            
            {/* Charge Indicator */}
            <Rect x={5} y={5} width={15} height={5} cornerRadius={2} fill="#333" />
            <Rect 
              x={6} y={6} 
              width={energy * 0.13} 
              height={3} 
              cornerRadius={1} 
              fill={color} 
              opacity={0.9}
            />
            
            {/* Muzzle Flash */}
            <Circle 
              x={32} y={7} 
              r={8 + Math.sin(time * 3) * 3} 
              fill={color} 
              opacity={0.2 + Math.sin(time * 4) * 0.2}
            />
          </Group>
        );

      default:
        return null;
    }
  };

  // Power efektleri
  const renderPowerEffects = () => {
    if (powerLevel === 'weak') return null;
    
    return (
      <Group>
        {/* Aura */}
        <Circle
          x={60}
          y={80}
          radius={50 + Math.sin(time * 2) * 5}
          fill={color}
          opacity={0.1 + Math.sin(time * 1.5) * 0.05}
          shadowColor={color}
          shadowBlur={20}
          shadowOpacity={0.3}
        />
        
        {/* Energy Particles */}
        {[...Array(effects.particles)].map((_, i) => {
          const angle = (i * 360 / effects.particles) * Math.PI / 180;
          const radius = 35 + Math.sin(time * 2 + i) * 8;
          const x = 60 + Math.cos(angle + time * 0.8) * radius;
          const y = 80 + Math.sin(angle + time * 0.8) * radius;
          
          return (
            <Circle
              key={i}
              x={x}
              y={y}
              radius={1.5 + Math.sin(time * 4 + i) * 0.5}
              fill={color}
              opacity={0.5 + Math.sin(time * 3 + i) * 0.4}
              shadowColor={color}
              shadowBlur={4}
              shadowOpacity={0.6}
            />
          );
        })}
        
        {/* Lightning */}
        {powerLevel === 'legendary' && [...Array(effects.lightning)].map((_, i) => {
          const angle = (i * 60) * Math.PI / 180;
          const length = 20 + Math.sin(time * 8 + i) * 10;
          const endX = 60 + Math.cos(angle + time * 3) * length;
          const endY = 80 + Math.sin(angle + time * 3) * length;
          
          return (
            <Line
              key={i}
              points={[60, 80, endX, endY]}
              stroke={lightColor}
              strokeWidth={2}
              opacity={0.3 + Math.sin(time * 10 + i) * 0.4}
            />
          );
        })}
      </Group>
    );
  };

  return (
    <Stage width={size} height={size} ref={stageRef}>
      <Layer>
        {/* Power Effects */}
        {renderPowerEffects()}
        
        {/* Ana Mech Grubu */}
        <AnimatedGroup {...floatingAnimation}>
          <Group x={0} y={0}>
            {/* Mech Robot Bileşenleri */}
            {renderMechLegs()}
            {renderMechBody()}
            {renderMechArms()}
            {renderMechHead()}
            {renderWarWeapon()}
          </Group>
        </AnimatedGroup>
      </Layer>
    </Stage>
  );
};

export default WarRobotKonva;
