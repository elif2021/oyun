import React, { useState } from "react";
import { IoAddCircleOutline, IoGridOutline, IoColorPaletteOutline, IoFlashOutline, IoShieldOutline, IoSpeedometerOutline } from "react-icons/io5";
import WarRobotKonva from './WarRobotKonva';
import TurkishHeroPage from './TurkishHeroPage';
import "./CharacterSelect.css";

export default function CharacterSelect({ user, onCharacterSelect }) {
  const [showCreator, setShowCreator] = useState(false);
  const [showTurkishHeroes, setShowTurkishHeroes] = useState(false);
  
  // Karakter yaratıcısı state'leri
  const [characterData, setCharacterData] = useState({
    name: "",
    color: "#00d4ff",
    strength: 50,
    speed: 50,
    armor: 50,
    energy: 50,
    weapon: "laser"
  });

  // Karakter yaratıcısına geç
  const goToCreator = () => {
    setShowCreator(true);
  };

  // Türk kahramanları sayfasına geç
  const goToTurkishHeroes = () => {
    setShowTurkishHeroes(true);
  };

  // Hazır karakterlere geri dön
  const backToSelection = () => {
    setShowCreator(false);
    setShowTurkishHeroes(false);
  };

  // Karakter özelliklerini güncelle
  const updateCharacterData = (field, value) => {
    setCharacterData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Karakteri kaydet ve oyuna başla
  const saveCharacter = () => {
    if (characterData.name.trim() === "") {
      alert("Lütfen karakterinize bir isim verin!");
      return;
    }
    onCharacterSelect({
      ...characterData,
      type: "custom",
      id: Date.now()
    });
  };

  // Güç seviyesini hesapla
  const getPowerLevel = () => {
    const totalPower = characterData.strength + characterData.speed + characterData.armor + characterData.energy;
    if (totalPower < 150) return 'weak';
    if (totalPower < 250) return 'normal';
    if (totalPower < 350) return 'strong';
    return 'legendary';
  };

  // Silah emoji'sini al
  const getWeaponEmoji = () => {
    const weapons = {
      laser: '🔫',
      plasma: '⚡',
      missile: '🚀',
      sword: '⚔️',
      cannon: '💥'
    };
    return weapons[characterData.weapon] || '🔫';
  };

  // Türk kahramanları sayfası gösteriliyorsa
  if (showTurkishHeroes) {
    return (
      <TurkishHeroPage 
        onBack={backToSelection}
        onSelectCharacter={onCharacterSelect}
      />
    );
  }

  // Karakter yaratıcısı gösteriliyorsa
  if (showCreator) {
    return (
      <div className="character-select-container">
        <h1>Kendi Karakterini Yarat! 🎨</h1>
        <p>Benzersiz savaşçını tasarla</p>
        
        <div className="creator-content">
          <button className="back-button" onClick={backToSelection}>
            ← Geri Dön
          </button>
          
          <div className="character-creator">
            <div className="creator-form">
              {/* Karakter İsmi */}
              <div className="form-group">
                <label>Karakter İsmi</label>
                <input
                  type="text"
                  value={characterData.name}
                  onChange={(e) => updateCharacterData('name', e.target.value)}
                  placeholder="Karakterinizin ismini girin..."
                  maxLength={20}
                />
              </div>

              {/* Renk Seçimi */}
              <div className="form-group">
                <label>
                  <IoColorPaletteOutline /> Ana Renk
                </label>
                <div className="color-options">
                  {["#00d4ff", "#ff00ff", "#ffff00", "#00ff00", "#ff0000", "#800080"].map(color => (
                    <div
                      key={color}
                      className={`color-option ${characterData.color === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => updateCharacterData('color', color)}
                    />
                  ))}
                </div>
              </div>

              {/* Özellik Barları */}
              <div className="stats-section">
                <h3>Karakter Özellikleri</h3>
                
                <div className="stat-group">
                  <label>
                    <IoFlashOutline /> Güç: {characterData.strength}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={characterData.strength}
                    onChange={(e) => updateCharacterData('strength', parseInt(e.target.value))}
                    className="stat-slider"
                  />
                </div>

                <div className="stat-group">
                  <label>
                    <IoSpeedometerOutline /> Hız: {characterData.speed}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={characterData.speed}
                    onChange={(e) => updateCharacterData('speed', parseInt(e.target.value))}
                    className="stat-slider"
                  />
                </div>

                <div className="stat-group">
                  <label>
                    <IoShieldOutline /> Zırh: {characterData.armor}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={characterData.armor}
                    onChange={(e) => updateCharacterData('armor', parseInt(e.target.value))}
                    className="stat-slider"
                  />
                </div>

                <div className="stat-group">
                  <label>
                    ⚡ Enerji: {characterData.energy}
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={characterData.energy}
                    onChange={(e) => updateCharacterData('energy', parseInt(e.target.value))}
                    className="stat-slider"
                  />
                </div>
              </div>

              {/* Silah Seçimi */}
              <div className="form-group">
                <label>Silah Türü</label>
                <select
                  value={characterData.weapon}
                  onChange={(e) => updateCharacterData('weapon', e.target.value)}
                  className="weapon-select"
                >
                  <option value="laser">🔫 Laser Silahı</option>
                  <option value="plasma">⚡ Plazma Topu</option>
                  <option value="missile">🚀 Füze Fırlatıcı</option>
                  <option value="sword">⚔️ Enerji Kılıcı</option>
                  <option value="cannon">💥 İyon Topu</option>
                </select>
              </div>

              {/* Karakter Önizlemesi */}
              <div className="character-preview">
                <h3>Karakter Önizlemesi</h3>
                
                <div className="character-avatar">
                  {/* Enerji Parçacıkları */}
                  <div className="energy-particles" style={{ color: characterData.color }}>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                  </div>
                  
                  {/* Gelişmiş Savaş Mech Robotu */}
                  <WarRobotKonva
                    color={characterData.color}
                    weapon={characterData.weapon}
                    powerLevel={getPowerLevel()}
                    strength={characterData.strength}
                    speed={characterData.speed}
                    armor={characterData.armor}
                    energy={characterData.energy}
                    size={160}
                  />
                </div>
                
                <div className="preview-info">
                  <p><strong>{characterData.name || "İsimsiz Savaşçı"}</strong></p>
                  <div className="preview-stats">
                    <span>💪 {characterData.strength}</span>
                    <span>⚡ {characterData.speed}</span>
                    <span>🛡️ {characterData.armor}</span>
                    <span>🔋 {characterData.energy}</span>
                  </div>
                  <div className="power-level">
                    <span className={`power-badge power-${getPowerLevel()}`}>
                      {getPowerLevel() === 'weak' && '⭐ Acemi'}
                      {getPowerLevel() === 'normal' && '⭐⭐ Savaşçı'}
                      {getPowerLevel() === 'strong' && '⭐⭐⭐ Elit'}
                      {getPowerLevel() === 'legendary' && '⭐⭐⭐⭐ Efsanevi'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Kaydet Butonu */}
              <button className="save-character-btn" onClick={saveCharacter}>
                Karakteri Kaydet ve Oyuna Başla! 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="character-select-container">
      <h1>Autobot Komutanı {user}, Karakterini Seç! 🤖</h1>
      <p>Hazır karakterlerden seç veya kendini tasarla</p>

      <div className="selection-options">
        <div className="option-card" onClick={goToCreator}>
          <IoAddCircleOutline className="option-icon" />
          <h3>Karakter Yarat</h3>
          <p>Kendi benzersiz karakterini tasarla</p>
        </div>

        <div className="option-card" onClick={goToTurkishHeroes}>
          <IoGridOutline className="option-icon" />
          <h3>Eski Türk Kahramanları</h3>
          <p>Bozkurt, Alparslan, Korkut Ata ve diğerleri</p>
        </div>
      </div>
    </div>
  );
}
