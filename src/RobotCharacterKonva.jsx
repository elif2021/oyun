import React, { useRef, useEffect, useState } from 'react';
import { Stage, Layer, Rect, Circle, Line, Group, Text, Arc } from 'react-konva';
import { useSpring, animated } from '@react-spring/konva';

const RobotCharacterKonva = ({ 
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
  
  // Gerçek zamanlı animasyon için timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => prev + 0.016); // 60 FPS
    }, 16);
    return () => clearInterval(timer);
  }, []);

  // Temel floating animasyonu
  const floatingAnimation = useSpring({
    from: { y: 0 },
    to: async (next) => {
      while (true) {
        await next({ y: -10 });
        await next({ y: 0 });
      }
    },
    config: { duration: powerLevel === 'legendary' ? 1500 : 2500 }
  });

  // Enerji çekirdeği animasyonu
  const energyCoreAnimation = useSpring({
    from: { scaleX: 1, scaleY: 1, opacity: 0.7 },
    to: async (next) => {
      while (true) {
        await next({ scaleX: 1.3, scaleY: 1.3, opacity: 1 });
        await next({ scaleX: 1, scaleY: 1, opacity: 0.7 });
      }
    },
    config: { duration: powerLevel === 'legendary' ? 800 : 1500 }
  });

  // Göz animasyonu
  const eyeAnimation = useSpring({
    from: { opacity: 0.5 },
    to: async (next) => {
      while (true) {
        await next({ opacity: 1 });
        await next({ opacity: 0.5 });
      }
    },
    config: { duration: 3000 }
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

  // Güç seviyesi efektleri
  const getPowerEffects = () => {
    switch(powerLevel) {
      case 'weak': return { particles: 0, glow: 2, shake: 0 };
      case 'normal': return { particles: 3, glow: 4, shake: 0 };
      case 'strong': return { particles: 6, glow: 8, shake: 1 };
      case 'legendary': return { particles: 12, glow: 15, shake: 2 };
      default: return { particles: 3, glow: 4, shake: 0 };
    }
  };

  const effects = getPowerEffects();

  // Silah rendering
  const renderWeapon = () => {
    const weaponX = 85;
    const weaponY = 35;

    switch(weapon) {
      case 'laser':
        return (
          <Group x={weaponX} y={weaponY}>
            {/* Ana Silah Gövdesi */}
            <Rect x={0} y={0} width={25} height={8} cornerRadius={4} fill="#c0c0c0" stroke="#606060" strokeWidth={1} />
            <Rect x={2} y={2} width={21} height={4} cornerRadius={2} fill={color} opacity={0.8} />
            
            {/* Namlu */}
            <Rect x={25} y={2} width={15} height={4} cornerRadius={2} fill="#606060" />
            <Rect x={26} y={3} width={13} height={2} cornerRadius={1} fill={lightColor} opacity={0.6} />
            
            {/* Laser Işını - Animasyonlu */}
            <Line points={[40, 4, 60, 4]} stroke="#ff0000" strokeWidth={3} opacity={0.9} />
            
            {/* Targeting Scope */}
            <Circle x={15} y={4} radius={3} stroke={color} strokeWidth={1} opacity={0.7} />
          </Group>
        );

      case 'plasma':
        return (
          <Group x={weaponX} y={weaponY - 5}>
            {/* Plazma Topu Gövdesi */}
            <Circle x={20} y={12} radius={15} fill="#c0c0c0" stroke="#606060" strokeWidth={2} />
            <Circle x={20} y={12} radius={12} fill={color} opacity={0.3} />
            
            {/* Enerji Çekirdeği */}
            <Circle x={20} y={12} radius={8} fill={color} opacity={0.9} />
            
            {/* Dönen Enerji Halkası */}
            <Circle x={20} y={12} radius={10} stroke={lightColor} strokeWidth={2} opacity={0.6} />
          </Group>
        );

      case 'missile':
        return (
          <Group x={weaponX - 3} y={weaponY + 2}>
            {/* Füze Gövdesi */}
            <Rect x={0} y={0} width={30} height={8} cornerRadius={4} fill="#c0c0c0" stroke="#606060" strokeWidth={1} />
            <Rect x={2} y={2} width={26} height={4} cornerRadius={2} fill={color} opacity={0.7} />
            
            {/* Status LED'leri */}
            <Circle x={8} y={4} radius={1.5} fill="#00ff00" opacity={0.8} />
            <Circle x={12} y={4} radius={1.5} fill="#ffff00" opacity={0.8} />
            <Circle x={16} y={4} radius={1.5} fill="#ff0000" opacity={0.8} />
          </Group>
        );

      case 'sword':
        return (
          <Group x={weaponX + 3} y={weaponY - 20}>
            {/* Kılıç Sapı */}
            <Rect x={-3} y={25} width={6} height={15} cornerRadius={3} fill="#606060" stroke={color} strokeWidth={1} />
            
            {/* Enerji Bıçağı */}
            <Rect x={-2} y={0} width={4} height={25} cornerRadius={2} fill={color} opacity={0.8} />
            <Rect x={-1} y={0} width={2} height={25} cornerRadius={1} fill="#ffffff" opacity={0.9} />
          </Group>
        );

      case 'cannon':
        return (
          <Group x={weaponX - 10} y={weaponY - 7}>
            {/* Ana Top Gövdesi */}
            <Rect x={0} y={0} width={35} height={12} cornerRadius={6} fill="#c0c0c0" stroke="#606060" strokeWidth={2} />
            <Rect x={2} y={2} width={31} height={8} cornerRadius={4} fill={darkColor} />
            
            {/* Namlu */}
            <Circle x={37} y={6} radius={8} fill="#606060" stroke={color} strokeWidth={2} />
            <Circle x={37} y={6} radius={5} fill="#000000" />
            
            {/* Şarj Göstergesi */}
            <Rect x={5} y={4} width={20} height={4} cornerRadius={2} fill="#333333" />
            <Rect x={6} y={5} width={energy * 0.18} height={2} cornerRadius={1} fill={color} opacity={0.9} />
          </Group>
        );

      default:
        return null;
    }
  };

  // Gelişmiş parçacık sistemi
  const renderParticles = () => {
    const particles = [];
    const particleCount = effects.particles;
    
    for(let i = 0; i < particleCount; i++) {
      const angle = (i * 360 / particleCount) * Math.PI / 180;
      const baseRadius = 45;
      const radiusOffset = Math.sin(time * 2 + i) * 8;
      const radius = baseRadius + radiusOffset;
      
      const x = 80 + Math.cos(angle + time * 0.8) * radius;
      const y = 80 + Math.sin(angle + time * 0.8) * radius;
      
      const opacity = 0.4 + Math.sin(time * 3 + i) * 0.4;
      const particleSize = 1.5 + Math.sin(time * 4 + i) * 0.8;
      
      particles.push(
        <Circle
          key={i}
          x={x}
          y={y}
          radius={particleSize}
          fill={color}
          opacity={opacity}
          shadowColor={color}
          shadowBlur={4}
          shadowOpacity={0.6}
        />
      );
    }
    return particles;
  };

  // Gelişmiş enerji halkaları
  const renderEnergyRings = () => {
    if (powerLevel === 'weak') return null;
    
    const rings = [];
    const ringCount = powerLevel === 'legendary' ? 4 : powerLevel === 'strong' ? 3 : 2;
    
    for(let i = 0; i < ringCount; i++) {
      const baseRadius = 20 + i * 15;
      const radiusOffset = Math.sin(time * 2 + i * 0.5) * 5;
      const radius = baseRadius + radiusOffset;
      const opacity = 0.2 + Math.sin(time * 1.5 + i) * 0.2;
      
      rings.push(
        <Circle
          key={i}
          x={80}
          y={80}
          radius={radius}
          stroke={i % 2 === 0 ? color : lightColor}
          strokeWidth={2}
          opacity={opacity}
        />
      );
    }
    return rings;
  };

  // Weapon-specific efektler
  const renderWeaponEffects = () => {
    switch(weapon) {
      case 'laser':
        return (
          <Group x={125} y={39}>
            {/* Laser ışını animasyonu */}
            <Line 
              points={[0, 0, 35, 0]} 
              stroke="#ff0000" 
              strokeWidth={3 + Math.sin(time * 8) * 1} 
              opacity={0.6 + Math.sin(time * 10) * 0.3}
              shadowColor="#ff0000"
              shadowBlur={8}
              shadowOpacity={0.8}
            />
            {/* Targeting cross */}
            <Line points={[-15, -3, -15, 3]} stroke={color} strokeWidth={1} opacity={0.7} />
            <Line points={[-18, 0, -12, 0]} stroke={color} strokeWidth={1} opacity={0.7} />
          </Group>
        );

      case 'plasma':
        return (
          <Group x={100} y={37}>
            {/* Dönen plasma halkaları */}
            <Circle 
              x={0} y={0} 
              radius={12 + Math.sin(time * 3) * 2} 
              stroke={color} 
              strokeWidth={2} 
              opacity={0.6}
              rotation={time * 50}
            />
            <Circle 
              x={0} y={0} 
              radius={8 + Math.sin(time * 4) * 1.5} 
              stroke={lightColor} 
              strokeWidth={1} 
              opacity={0.8}
              rotation={-time * 80}
            />
          </Group>
        );

      case 'missile':
        const ledColors = ['#00ff00', '#ffff00', '#ff0000'];
        return (
          <Group x={86} y={36}>
            {ledColors.map((ledColor, i) => (
              <Circle
                key={i}
                x={8 + i * 4}
                y={4}
                radius={1.5}
                fill={ledColor}
                opacity={0.5 + Math.sin(time * (5 + i)) * 0.4}
                shadowColor={ledColor}
                shadowBlur={3}
                shadowOpacity={0.8}
              />
            ))}
          </Group>
        );

      case 'sword':
        return (
          <Group x={91} y={15}>
            {/* Enerji parçacıkları kılıç boyunca */}
            {[...Array(5)].map((_, i) => (
              <Circle
                key={i}
                x={0}
                y={5 + i * 4 + Math.sin(time * 4 + i) * 2}
                radius={0.8}
                fill={lightColor}
                opacity={0.5 + Math.sin(time * 3 + i) * 0.3}
              />
            ))}
          </Group>
        );

      case 'cannon':
        return (
          <Group x={112} y={34}>
            {/* Şarj efekti */}
            <Circle 
              x={0} y={0} 
              radius={6 + Math.sin(time * 2) * 2} 
              fill={color} 
              opacity={0.2 + Math.sin(time * 3) * 0.2}
            />
            {/* Enerji buildup */}
            <Circle 
              x={0} y={0} 
              radius={3} 
              fill="#ff6600" 
              opacity={0.6 + Math.sin(time * 5) * 0.3}
              shadowColor="#ff6600"
              shadowBlur={6}
              shadowOpacity={0.7}
            />
          </Group>
        );

      default:
        return null;
    }
  };

  // Ana robot gövdesi
  const AnimatedGroup = animated(Group);

  // Power level'a göre gelişmiş enerji core
  const renderEnergyCore = () => {
    const coreSize = powerLevel === 'legendary' ? 8 : powerLevel === 'strong' ? 6 : 4;
    const pulseIntensity = powerLevel === 'legendary' ? 1.5 : powerLevel === 'strong' ? 1.2 : 1;
    
    return (
      <Group x={80} y={80}>
        {/* Ana enerji core */}
        <Circle
          radius={coreSize + Math.sin(time * 3) * 2 * pulseIntensity}
          fill={lightColor}
          opacity={0.8}
          shadowColor={color}
          shadowBlur={12 * pulseIntensity}
          shadowOpacity={0.9}
        />
        
        {/* İç parlama */}
        <Circle
          radius={coreSize * 0.5 + Math.sin(time * 5) * 1 * pulseIntensity}
          fill="#ffffff"
          opacity={0.5 + Math.sin(time * 4) * 0.3}
        />
        
        {/* Legendary power için extra efektler */}
        {powerLevel === 'legendary' && (
          <>
            {/* Dönen enerji halkası */}
            <Circle
              radius={coreSize + 3}
              stroke={color}
              strokeWidth={2}
              opacity={0.4}
              rotation={time * 60}
              dash={[5, 5]}
            />
            
            {/* Lightning efektleri */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45) * Math.PI / 180;
              const length = 15 + Math.sin(time * 6 + i) * 5;
              const endX = Math.cos(angle + time * 2) * length;
              const endY = Math.sin(angle + time * 2) * length;
              
              return (
                <Line
                  key={i}
                  points={[0, 0, endX, endY]}
                  stroke={lightColor}
                  strokeWidth={1}
                  opacity={0.3 + Math.sin(time * 8 + i) * 0.3}
                />
              );
            })}
          </>
        )}
      </Group>
    );
  };

  // Gelişmiş gölge ve aura sistemi
  const renderAura = () => {
    if (powerLevel === 'weak') return null;
    
    const auraSize = powerLevel === 'legendary' ? 120 : 90;
    const auraIntensity = powerLevel === 'legendary' ? 0.4 : 0.2;
    
    return (
      <Circle
        x={80}
        y={80}
        radius={auraSize + Math.sin(time * 1.5) * 10}
        fill={color}
        opacity={auraIntensity * (0.5 + Math.sin(time * 2) * 0.3)}
        shadowColor={color}
        shadowBlur={30}
        shadowOpacity={0.6}
      />
    );
  };

  return (
    <Stage width={size} height={size} ref={stageRef}>
      <Layer>
        {/* Gelişmiş Aura Sistemi */}
        {renderAura()}

        {/* Enerji Alanı - Enhanced */}
        {powerLevel !== 'weak' && (
          <Circle
            x={size/2}
            y={size/2}
            radius={size/2 - 10 + Math.sin(time * 1.2) * 5}
            fill={color}
            opacity={0.08 + Math.sin(time * 2) * 0.05}
            shadowColor={color}
            shadowBlur={15}
            shadowOpacity={0.3}
          />
        )}

        {/* Gelişmiş Parçacık Sistemi */}
        {powerLevel !== 'weak' && renderParticles()}

        {/* Enerji Halkaları */}
        {renderEnergyRings()}

        {/* Weapon Efektleri */}
        {renderWeaponEffects()}

        {/* Ana Robot Grubu */}
        <AnimatedGroup {...floatingAnimation}>
          {/* Robot Gövdesi */}
          <Group x={0} y={0}>
            {/* Ana Gövde - 3D Efektli */}
            <Rect 
              x={35} y={45} 
              width={50} height={65} 
              cornerRadius={12} 
              fill={color} 
              stroke={darkColor}
              strokeWidth={2}
              shadowColor={color}
              shadowBlur={effects.glow}
              shadowOpacity={0.6}
            />
            
            {/* Gövde Panelleri */}
            <Rect x={38} y={48} width={44} height={8} cornerRadius={4} fill="#606060" opacity={0.8} />
            <Rect x={38} y={58} width={44} height={8} cornerRadius={4} fill="#606060" opacity={0.8} />
            
            {/* Göğüs Ana Paneli */}
            <Rect 
              x={42} y={68} 
              width={36} height={32} 
              cornerRadius={8} 
              fill="#222222"
              stroke={color}
              strokeWidth={1.5}
            />
            
            {/* Gelişmiş Enerji Çekirdeği */}
            {renderEnergyCore()}

            {/* Kafa */}
            <Rect 
              x={43} y={18} 
              width={34} height={32} 
              cornerRadius={10} 
              fill={color}
              stroke={darkColor}
              strokeWidth={2}
              shadowColor={color}
              shadowBlur={effects.glow * 0.5}
              shadowOpacity={0.4}
            />
            
            {/* Antenna/Sensörler */}
            <Circle x={50} y={22} radius={2} fill={lightColor} opacity={0.9} />
            <Circle x={70} y={22} radius={2} fill={lightColor} opacity={0.9} />
            
            {/* Gelişmiş Gözler */}
            <Circle x={53} y={32} radius={4} fill="#00ffff" opacity={0.95} 
              shadowColor="#00ffff" shadowBlur={6} shadowOpacity={0.8} />
            <Circle x={67} y={32} radius={4} fill="#00ffff" opacity={0.95}
              shadowColor="#00ffff" shadowBlur={6} shadowOpacity={0.8} />
            
            {/* Göz LED'leri */}
            <Circle x={53} y={32} radius={1.5} fill="#ffffff" opacity={0.9} />
            <Circle x={67} y={32} radius={1.5} fill="#ffffff" opacity={0.9} />

            {/* Sol Kol */}
            <Rect x={18} y={52} width={17} height={15} cornerRadius={8} fill={color} stroke={darkColor} strokeWidth={1.5} />
            <Circle x={26} y={67} radius={4} fill="#606060" stroke={color} strokeWidth={1} />
            <Rect x={20} y={71} width={12} height={20} cornerRadius={6} fill={color} stroke={darkColor} strokeWidth={1.5} />
            
            {/* Sağ Kol */}
            <Rect x={85} y={52} width={17} height={15} cornerRadius={8} fill={color} stroke={darkColor} strokeWidth={1.5} />
            <Circle x={94} y={67} radius={4} fill="#606060" stroke={color} strokeWidth={1} />
            <Rect x={88} y={71} width={12} height={20} cornerRadius={6} fill={color} stroke={darkColor} strokeWidth={1.5} />
            
            {/* Eller */}
            <Circle x={26} y={95} radius={7} fill={color} stroke={darkColor} strokeWidth={1.5} />
            <Circle x={94} y={95} radius={7} fill={color} stroke={darkColor} strokeWidth={1.5} />
            
            {/* Parmak Detayları */}
            <Rect x={23} y={98} width={2} height={4} cornerRadius={1} fill={lightColor} opacity={0.8} />
            <Rect x={26} y={99} width={2} height={3} cornerRadius={1} fill={lightColor} opacity={0.8} />
            <Rect x={29} y={98} width={2} height={4} cornerRadius={1} fill={lightColor} opacity={0.8} />
            
            <Rect x={91} y={98} width={2} height={4} cornerRadius={1} fill={lightColor} opacity={0.8} />
            <Rect x={94} y={99} width={2} height={3} cornerRadius={1} fill={lightColor} opacity={0.8} />
            <Rect x={97} y={98} width={2} height={4} cornerRadius={1} fill={lightColor} opacity={0.8} />

            {/* Bacaklar */}
            <Rect x={40} y={110} width={14} height={12} cornerRadius={7} fill={color} stroke={darkColor} strokeWidth={1.5} />
            <Circle x={47} y={122} radius={3} fill="#606060" stroke={color} strokeWidth={1} />
            <Rect x={43} y={125} width={8} height={18} cornerRadius={4} fill={color} stroke={darkColor} strokeWidth={1.5} />
            
            <Rect x={66} y={110} width={14} height={12} cornerRadius={7} fill={color} stroke={darkColor} strokeWidth={1.5} />
            <Circle x={73} y={122} radius={3} fill="#606060" stroke={color} strokeWidth={1} />
            <Rect x={69} y={125} width={8} height={18} cornerRadius={4} fill={color} stroke={darkColor} strokeWidth={1.5} />
            
            {/* Ayaklar */}
            <Circle x={47} y={148} radius={8} fill={color} stroke={darkColor} strokeWidth={1.5} scaleY={0.6} />
            <Circle x={73} y={148} radius={8} fill={color} stroke={darkColor} strokeWidth={1.5} scaleY={0.6} />

            {/* Güç Göstergeleri */}
            {strength > 70 && (
              <Group opacity={0.6}>
                <Line points={[40, 75, 45, 75]} stroke={color} strokeWidth={2} />
                <Line points={[75, 75, 80, 75]} stroke={color} strokeWidth={2} />
                <Line points={[40, 78, 45, 78]} stroke={color} strokeWidth={1} />
                <Line points={[75, 78, 80, 78]} stroke={color} strokeWidth={1} />
              </Group>
            )}

            {/* Hız Göstergesi */}
            {speed > 70 && (
              <Group opacity={0.5}>
                <Line points={[20, 40, 25, 35, 30, 40, 25, 45]} closed fill={color} />
                <Line points={[90, 40, 95, 35, 100, 40, 95, 45]} closed fill={color} />
              </Group>
            )}

            {/* Armor Göstergesi */}
            {armor > 80 && (
              <Group opacity={0.4}>
                <Rect x={32} y={42} width={56} height={3} cornerRadius={1.5} fill={lightColor} />
                <Rect x={32} y={107} width={56} height={3} cornerRadius={1.5} fill={lightColor} />
              </Group>
            )}

            {/* Energy Halkaları */}
            {energy > 80 && (
              <Group opacity={0.7}>
                <Circle x={60} y={84} radius={15} stroke={color} strokeWidth={1} opacity={0.3} />
                <Circle x={60} y={84} radius={12} stroke={lightColor} strokeWidth={1} opacity={0.5} />
              </Group>
            )}
          </Group>

          {/* Silah */}
          {renderWeapon()}
        </AnimatedGroup>

        {/* Güç Seviyesi Badge */}
        <Group x={size - 60} y={10}>
          <Rect x={0} y={0} width={50} height={20} cornerRadius={10} fill="rgba(0,0,0,0.7)" />
          <Text 
            x={25} y={10} 
            text={powerLevel.toUpperCase()} 
            fontSize={10} 
            fill={color} 
            align="center" 
            verticalAlign="middle"
            fontStyle="bold"
          />
        </Group>

        {/* Stats Display */}
        <Group x={10} y={size - 40}>
          <Text x={0} y={0} text={`STR: ${strength}`} fontSize={8} fill="#ffffff" />
          <Text x={0} y={10} text={`SPD: ${speed}`} fontSize={8} fill="#ffffff" />
          <Text x={0} y={20} text={`ARM: ${armor}`} fontSize={8} fill="#ffffff" />
          <Text x={0} y={30} text={`NRG: ${energy}`} fontSize={8} fill="#ffffff" />
        </Group>
      </Layer>
    </Stage>
  );
};

export default RobotCharacterKonva;
