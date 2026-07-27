import React from 'react';

const RobotCharacter = ({ 
  color = "#00d4ff", 
  weapon = "laser", 
  powerLevel = "normal",
  strength = 50,
  speed = 50,
  armor = 50,
  energy = 50,
  size = 120 
}) => {
  
  // Güç seviyesine göre glow efekti
  const getGlowIntensity = () => {
    switch(powerLevel) {
      case 'weak': return 3;
      case 'normal': return 6;
      case 'strong': return 12;
      case 'legendary': return 18;
      default: return 6;
    }
  };

  // Renk tonlarını hesapla
  const getDarkerColor = (hex, percent) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  const getLighterColor = (hex, percent) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  };

  const darkColor = getDarkerColor(color, 30);
  const lightColor = getLighterColor(color, 20);
  const metalColor = "#c0c0c0";
  const darkMetal = "#606060";

  // Gelişmiş silah çizimi
  const renderWeapon = () => {
    const weaponProps = {
      fill: color,
      stroke: darkColor,
      strokeWidth: 1.5,
      filter: `url(#weaponGlow)`
    };

    switch(weapon) {
      case 'laser':
        return (
          <g transform="translate(85, 35)">
            {/* Silah Gövdesi */}
            <rect x="0" y="0" width="25" height="8" rx="4" fill={metalColor} stroke={darkMetal} strokeWidth="1" />
            <rect x="2" y="2" width="21" height="4" rx="2" fill={color} opacity="0.8" />
            
            {/* Namlu */}
            <rect x="25" y="2" width="15" height="4" rx="2" fill={darkMetal} />
            <rect x="26" y="3" width="13" height="2" rx="1" fill={lightColor} opacity="0.6" />
            
            {/* Laser Işığı */}
            <line x1="40" y1="4" x2="55" y2="4" stroke="#ff0000" strokeWidth="3" opacity="0.9">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.8s" repeatCount="indefinite" />
              <animate attributeName="stroke-width" values="2;4;2" dur="0.8s" repeatCount="indefinite" />
            </line>
            
            {/* Targeting Scope */}
            <circle cx="15" cy="4" r="3" fill="none" stroke={color} strokeWidth="1" opacity="0.7">
              <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      
      case 'plasma':
        return (
          <g transform="translate(75, 28)">
            {/* Plazma Top Launcher Gövdesi */}
            <rect x="0" y="0" width="30" height="16" rx="8" fill={metalColor} stroke={darkMetal} strokeWidth="2" />
            <rect x="2" y="2" width="26" height="12" rx="6" fill="#2a2a2a" />
            
            {/* Launcher Namlu */}
            <rect x="30" y="4" width="8" height="8" rx="4" fill={darkMetal} stroke={color} strokeWidth="2" />
            <circle cx="34" cy="8" r="3" fill="#111111" />
            
            {/* Ana Plazma Topu - Gerçek Top Şekli */}
            <g transform="translate(42, 8)">
              <circle 
                cx="0" cy="0" 
                r={6 + Math.sin(Date.now() * 0.008) * 1} 
                fill={color} 
                opacity="0.9"
                filter="url(#plasmaGlow)"
              >
                <animate attributeName="r" values="5;8;5" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;1;0.7" dur="1.5s" repeatCount="indefinite" />
              </circle>
              
              {/* İç Enerji Çekirdeği */}
              <circle 
                cx="0" cy="0" 
                r="4" 
                fill={lightColor} 
                opacity="0.8"
              >
                <animate attributeName="r" values="3;5;3" dur="1.2s" repeatCount="indefinite" />
              </circle>
              
              {/* Top İç Parlaması */}
              <circle 
                cx="0" cy="0" 
                r="2" 
                fill="#ffffff" 
                opacity="0.9"
              >
                <animate attributeName="r" values="1;3;1" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" repeatCount="indefinite" />
              </circle>
              
              {/* Elektrik Çizgileri - Topun Üzerinde */}
              <path 
                d="M -3 -2 L -1 0 L -3 2 M 3 -2 L 1 0 L 3 2" 
                stroke={lightColor} 
                strokeWidth="1" 
                fill="none" 
                opacity="0.7"
              >
                <animate attributeName="opacity" values="0.3;1;0.3" dur="0.5s" repeatCount="indefinite" />
              </path>
              
              {/* Dönen Enerji Halkası */}
              <circle 
                cx="0" cy="0" 
                r="7" 
                fill="none" 
                stroke={color} 
                strokeWidth="1" 
                opacity="0.5"
              >
                <animateTransform 
                  attributeName="transform" 
                  type="rotate" 
                  values="0 0 0;360 0 0" 
                  dur="2s" 
                  repeatCount="indefinite" 
                />
                <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
              </circle>
            </g>
            
            {/* Robot Kol Atış Hareketi İçin Transform */}
            <g className="throwing-arm">
              <animateTransform 
                attributeName="transform" 
                type="rotate" 
                values="0 15 8;-20 15 8;0 15 8" 
                dur="2s" 
                repeatCount="indefinite" 
              />
            </g>
            
            {/* Plazma Işın Saçılması - Toptan Çıkan */}
            <g opacity="0.8">
              {/* Ana Işın Demetleri */}
              <line x1="48" y1="8" x2="65" y2="5" stroke={lightColor} strokeWidth="2" opacity="0.6">
                <animate attributeName="opacity" values="0.2;0.8;0.2" dur="0.8s" repeatCount="indefinite" />
                <animate attributeName="x2" values="65;70;65" dur="0.8s" repeatCount="indefinite" />
              </line>
              <line x1="48" y1="8" x2="65" y2="11" stroke={color} strokeWidth="2" opacity="0.6">
                <animate attributeName="opacity" values="0.2;0.8;0.2" dur="1s" repeatCount="indefinite" />
                <animate attributeName="x2" values="65;68;65" dur="1s" repeatCount="indefinite" />
              </line>
              <line x1="48" y1="8" x2="65" y2="8" stroke="#ffffff" strokeWidth="3" opacity="0.7">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="0.6s" repeatCount="indefinite" />
                <animate attributeName="x2" values="65;72;65" dur="0.6s" repeatCount="indefinite" />
              </line>
              
              {/* Yan Işınlar */}
              <line x1="48" y1="8" x2="60" y2="2" stroke={lightColor} strokeWidth="1" opacity="0.4">
                <animate attributeName="opacity" values="0.1;0.6;0.1" dur="1.2s" repeatCount="indefinite" />
              </line>
              <line x1="48" y1="8" x2="60" y2="14" stroke={lightColor} strokeWidth="1" opacity="0.4">
                <animate attributeName="opacity" values="0.1;0.6;0.1" dur="1.4s" repeatCount="indefinite" />
              </line>
              
              {/* Işın Parçacıkları */}
              <circle cx="52" cy="6" r="1" fill={lightColor} opacity="0.6">
                <animate attributeName="cx" values="52;68;52" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0;0.6" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <circle cx="52" cy="10" r="1" fill={color} opacity="0.5">
                <animate attributeName="cx" values="52;66;52" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0;0.5" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <circle cx="52" cy="8" r="0.8" fill="#ffffff" opacity="0.7">
                <animate attributeName="cx" values="52;70;52" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0;0.7" dur="1.2s" repeatCount="indefinite" />
              </circle>
            </g>
            
            {/* Cooling Vents */}
            <line x1="6" y1="1" x2="6" y2="15" stroke={darkMetal} strokeWidth="1" opacity="0.6" />
            <line x1="9" y1="1" x2="9" y2="15" stroke={darkMetal} strokeWidth="1" opacity="0.6" />
            <line x1="12" y1="1" x2="12" y2="15" stroke={darkMetal} strokeWidth="1" opacity="0.6" />
          </g>
        );
      
      case 'missile':
        return (
          <g transform="translate(78, 32)">
            {/* Füze Gövdesi */}
            <rect x="0" y="0" width="30" height="8" rx="4" fill={metalColor} stroke={darkMetal} strokeWidth="1" />
            <rect x="2" y="2" width="26" height="4" rx="2" fill={color} opacity="0.7" />
            
            {/* Füze Burun Konisi */}
            <polygon points="30,0 40,4 30,8" fill={darkMetal} stroke={darkColor} strokeWidth="1" />
            
            {/* Kontrol Yüzeyleri */}
            <polygon points="5,0 10,0 8,4 7,4" fill={darkMetal} />
            <polygon points="5,8 10,8 8,4 7,4" fill={darkMetal} />
            
            {/* Status LED'leri */}
            <circle cx="8" cy="4" r="1.5" fill="#00ff00" opacity="0.8">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="12" cy="4" r="1.5" fill="#ffff00" opacity="0.8">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.7s" repeatCount="indefinite" />
            </circle>
            <circle cx="16" cy="4" r="1.5" fill="#ff0000" opacity="0.8">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.9s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      
      case 'sword':
        return (
          <g transform="translate(88, 15)">
            {/* Kılıç Sapı */}
            <rect x="-3" y="25" width="6" height="15" rx="3" fill={darkMetal} stroke={color} strokeWidth="1" />
            <rect x="-4" y="22" width="8" height="5" rx="2" fill={metalColor} />
            
            {/* Enerji Bıçağı */}
            <rect x="-2" y="0" width="4" height="25" rx="2" fill={color} opacity="0.8" />
            <rect x="-1" y="0" width="2" height="25" rx="1" fill="#ffffff" opacity="0.9">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
            </rect>
            
            {/* Enerji Parçacıkları */}
            <circle cx="0" cy="5" r="1" fill={lightColor} opacity="0.6">
              <animate attributeName="cy" values="5;25;5" dur="1.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="15" r="1" fill={lightColor} opacity="0.4">
              <animate attributeName="cy" values="15;25;15" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      
      case 'cannon':
        return (
          <g transform="translate(75, 28)">
            {/* Ana Top Gövdesi */}
            <rect x="0" y="0" width="35" height="12" rx="6" fill={metalColor} stroke={darkMetal} strokeWidth="2" />
            <rect x="2" y="2" width="31" height="8" rx="4" fill={darkColor} />
            
            {/* Namlu */}
            <circle cx="37" cy="6" r="8" fill={darkMetal} stroke={color} strokeWidth="2" />
            <circle cx="37" cy="6" r="5" fill="#000000" />
            
            {/* Enerji Deşarjı */}
            <circle cx="37" cy="6" r="4" fill={color} opacity="0.3">
              <animate attributeName="r" values="4;7;4" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2.5s" repeatCount="indefinite" />
            </circle>
          </g>
        );
      
      default:
        return null;
    }
  };

  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 120 120" 
      style={{ 
        filter: `drop-shadow(0 0 ${getGlowIntensity()}px ${color})`,
        animation: powerLevel === 'legendary' ? 'legendaryFloat 2s ease-in-out infinite' : 'robotFloat 3s ease-in-out infinite'
      }}
    >
      {/* Filtreler ve Gradientler */}
      <defs>
        {/* Robot Glow Filtresi */}
        <filter id="robotGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={getGlowIntensity()} result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>
        
        {/* Silah Glow Filtresi */}
        <filter id="weaponGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>

        {/* Plazma Top Glow Filtresi */}
        <filter id="plasmaGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feColorMatrix in="coloredBlur" type="matrix" values="1 0 1 0 0  0 1 1 0 0  1 1 1 0 0  0 0 0 1 0"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/> 
          </feMerge>
        </filter>

        {/* Metal Gradient */}
        <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={lightColor} stopOpacity="1" />
          <stop offset="50%" stopColor={color} stopOpacity="0.8" />
          <stop offset="100%" stopColor={darkColor} stopOpacity="1" />
        </linearGradient>

        {/* Göğüs Panel Gradient */}
        <linearGradient id="chestGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#444444" stopOpacity="1" />
          <stop offset="50%" stopColor="#222222" stopOpacity="1" />
          <stop offset="100%" stopColor="#111111" stopOpacity="1" />
        </linearGradient>

        {/* Enerji Alanı Gradient */}
        <radialGradient id="energyGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.6" />
          <stop offset="70%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0.05" />
        </radialGradient>

        {/* Göz Işığı */}
        <radialGradient id="eyeGradient" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="50%" stopColor="#00ffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0088ff" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      {/* Enerji Alanı */}
      {powerLevel !== 'weak' && (
        <circle 
          cx="60" 
          cy="60" 
          r="55" 
          fill="url(#energyGradient)" 
          opacity="0.3"
        >
          <animate attributeName="r" values="50;60;50" dur="3s" repeatCount="indefinite" />
        </circle>
      )}

      {/* Gelişmiş Robot Gövdesi */}
      <g filter="url(#robotGlow)">
        {/* Ana Gövde - 3D Efektli */}
        <rect 
          x="35" 
          y="45" 
          width="50" 
          height="65" 
          rx="12" 
          fill="url(#metalGradient)" 
          stroke={darkColor}
          strokeWidth="2"
        />
        
        {/* Gövde Panelleri */}
        <rect x="38" y="48" width="44" height="8" rx="4" fill={darkMetal} opacity="0.8" />
        <rect x="38" y="58" width="44" height="8" rx="4" fill={darkMetal} opacity="0.8" />
        
        {/* Göğüs Ana Paneli */}
        <rect 
          x="42" 
          y="68" 
          width="36" 
          height="32" 
          rx="8" 
          fill="url(#chestGradient)"
          stroke={color}
          strokeWidth="1.5"
        />
        
        {/* Enerji Çekirdeği - Gelişmiş */}
        <circle 
          cx="60" 
          cy="84" 
          r="10" 
          fill={color} 
          opacity="0.9"
          stroke={lightColor}
          strokeWidth="2"
        >
          <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
          <animate attributeName="r" values="9;11;9" dur="2s" repeatCount="indefinite" />
        </circle>
        
        {/* İç Enerji Halkası */}
        <circle 
          cx="60" 
          cy="84" 
          r="6" 
          fill="none" 
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.8"
        >
          <animateTransform 
            attributeName="transform" 
            type="rotate" 
            values="0 60 84;360 60 84" 
            dur="4s" 
            repeatCount="indefinite" 
          />
        </circle>

        {/* Kafa - Daha Detaylı */}
        <rect 
          x="43" 
          y="18" 
          width="34" 
          height="32" 
          rx="10" 
          fill="url(#metalGradient)"
          stroke={darkColor}
          strokeWidth="2"
        />
        
        {/* Kafa Alt Paneli */}
        <rect x="46" y="38" width="28" height="8" rx="4" fill={darkMetal} opacity="0.7" />
        
        {/* Antenna/Sensörler */}
        <circle cx="50" cy="22" r="2" fill={color} opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="70" cy="22" r="2" fill={color} opacity="0.9">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
        </circle>
        
        {/* Gelişmiş Gözler */}
        <ellipse cx="53" cy="32" rx="4" ry="3" fill="url(#eyeGradient)" opacity="0.95">
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="67" cy="32" rx="4" ry="3" fill="url(#eyeGradient)" opacity="0.95">
          <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite" />
        </ellipse>
        
        {/* Göz LED'leri */}
        <circle cx="53" cy="32" r="1.5" fill="#ffffff" opacity="0.9" />
        <circle cx="67" cy="32" r="1.5" fill="#ffffff" opacity="0.9" />

        {/* Sol Kol - Artikülasyonlu */}
        <rect x="18" y="52" width="17" height="15" rx="8" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="26" cy="67" r="4" fill={darkMetal} stroke={color} strokeWidth="1" />
        <rect x="20" y="71" width="12" height="20" rx="6" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        
        {/* Sağ Kol - Artikülasyonlu */}
        <rect x="85" y="52" width="17" height="15" rx="8" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="94" cy="67" r="4" fill={darkMetal} stroke={color} strokeWidth="1" />
        <rect x="88" y="71" width="12" height="20" rx="6" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        
        {/* Gelişmiş Eller */}
        <circle cx="26" cy="95" r="7" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="26" cy="95" r="4" fill={darkMetal} />
        <circle cx="94" cy="95" r="7" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="94" cy="95" r="4" fill={darkMetal} />
        
        {/* Parmak Detayları */}
        <rect x="23" y="98" width="2" height="4" rx="1" fill={color} opacity="0.8" />
        <rect x="26" y="99" width="2" height="3" rx="1" fill={color} opacity="0.8" />
        <rect x="29" y="98" width="2" height="4" rx="1" fill={color} opacity="0.8" />
        
        <rect x="91" y="98" width="2" height="4" rx="1" fill={color} opacity="0.8" />
        <rect x="94" y="99" width="2" height="3" rx="1" fill={color} opacity="0.8" />
        <rect x="97" y="98" width="2" height="4" rx="1" fill={color} opacity="0.8" />

        {/* Sol Bacak - Artikülasyonlu */}
        <rect x="40" y="110" width="14" height="12" rx="7" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="47" cy="122" r="3" fill={darkMetal} stroke={color} strokeWidth="1" />
        <rect x="43" y="125" width="8" height="18" rx="4" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        
        {/* Sağ Bacak - Artikülasyonlu */}
        <rect x="66" y="110" width="14" height="12" rx="7" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <circle cx="73" cy="122" r="3" fill={darkMetal} stroke={color} strokeWidth="1" />
        <rect x="69" y="125" width="8" height="18" rx="4" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        
        {/* Gelişmiş Ayaklar */}
        <ellipse cx="47" cy="148" rx="10" ry="5" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        <ellipse cx="73" cy="148" rx="10" ry="5" fill="url(#metalGradient)" stroke={darkColor} strokeWidth="1.5" />
        
        {/* Ayak Detayları */}
        <rect x="42" y="146" width="10" height="3" rx="1.5" fill={darkMetal} />
        <rect x="68" y="146" width="10" height="3" rx="1.5" fill={darkMetal} />

      </g>

      {/* Silah */}
      {renderWeapon()}

      {/* Gelişmiş Enerji Parçacıkları ve Efektler */}
      {powerLevel === 'legendary' && (
        <g opacity="0.8">
          {/* Dönen Enerji Halkası */}
          <circle cx="60" cy="60" r="50" fill="none" stroke={color} strokeWidth="2" opacity="0.3">
            <animateTransform 
              attributeName="transform" 
              type="rotate" 
              values="0 60 60;360 60 60" 
              dur="4s" 
              repeatCount="indefinite" 
            />
          </circle>
          
          {/* Parçacık Sistemi */}
          {[...Array(12)].map((_, i) => (
            <circle 
              key={i} 
              cx={60 + Math.cos(i * 30 * Math.PI / 180) * 35} 
              cy={60 + Math.sin(i * 30 * Math.PI / 180) * 35} 
              r="2" 
              fill={color}
              opacity="0.7"
            >
              <animateTransform 
                attributeName="transform" 
                type="rotate" 
                values={`0 60 60;360 60 60`} 
                dur={`${3 + i * 0.2}s`} 
                repeatCount="indefinite" 
              />
              <animate 
                attributeName="opacity" 
                values="0.3;1;0.3" 
                dur={`${1.5 + i * 0.1}s`} 
                repeatCount="indefinite" 
              />
            </circle>
          ))}
          
          {/* Lightning Efektleri */}
          <path 
            d="M 30 30 L 35 25 L 32 20 L 38 15 L 42 20 L 40 25 L 45 30" 
            fill="none" 
            stroke={lightColor} 
            strokeWidth="2" 
            opacity="0.6"
          >
            <animate attributeName="opacity" values="0;1;0" dur="0.3s" repeatCount="indefinite" />
          </path>
          <path 
            d="M 90 30 L 85 25 L 88 20 L 82 15 L 78 20 L 80 25 L 75 30" 
            fill="none" 
            stroke={lightColor} 
            strokeWidth="2" 
            opacity="0.6"
          >
            <animate attributeName="opacity" values="0;1;0" dur="0.4s" repeatCount="indefinite" />
          </path>
        </g>
      )}

      {/* Strong Level Efektleri */}
      {powerLevel === 'strong' && (
        <g opacity="0.6">
          <circle cx="60" cy="60" r="45" fill="none" stroke={color} strokeWidth="1" opacity="0.4">
            <animate attributeName="r" values="40;50;40" dur="3s" repeatCount="indefinite" />
          </circle>
          {[...Array(6)].map((_, i) => (
            <circle 
              key={i} 
              cx={60 + Math.cos(i * 60 * Math.PI / 180) * 30} 
              cy={60 + Math.sin(i * 60 * Math.PI / 180) * 30} 
              r="1.5" 
              fill={color}
              opacity="0.5"
            >
              <animate 
                attributeName="opacity" 
                values="0.2;0.8;0.2" 
                dur={`${2 + i * 0.3}s`} 
                repeatCount="indefinite" 
              />
            </circle>
          ))}
        </g>
      )}

      {/* Energy Level Göstergesi - Gövdede Zaten Var */}
      {/* Artık gereksiz - enerji göstergesi robot gövdesinde mevcut */}
    </svg>
  );
};

export default RobotCharacter;
