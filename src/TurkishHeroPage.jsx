import React, { useState, useEffect } from 'react';
import './TurkishHeroPage.css';
import Horse3D from './components/Horse3D';

const TurkishHeroPage = ({ onBack, onSelectCharacter }) => {
  const [animationActive, setAnimationActive] = useState(false);

  useEffect(() => {
    setAnimationActive(true);
  }, []);

  return (
    <div className={`turkish-hero-page ${animationActive ? 'active' : ''}`}>
      {/* Header */}
      <header className="hero-header">
        <button className="back-button" onClick={onBack}>
          <span className="arrow">←</span>
          Geri Dön
        </button>
        <h1 className="page-title">
          <span className="title-main">ESKİ TÜRK KAHRAMANLARI</span>
          <span className="title-sub">Atalarımızın Efsanevi Savaşçıları</span>
        </h1>
      </header>

      {/* 3D At Üstünde Savaşçı */}
      <div className="content">
        <div className="warrior-container">
          <div className="horse-3d-scene">
            <Horse3D />
          </div>
          
          {/* Karakter Bilgisi */}
          <div className="character-info">
            <h2 className="character-name">TÜRK ALPI</h2>
            <p className="character-title">Bozkırın Efendisi</p>
            <div className="character-stats">
              <div className="stat-item">
                <span className="stat-icon">⚔️</span>
                <span className="stat-label">Güç</span>
                <div className="stat-bar">
                  <div className="stat-fill" style={{width: '90%'}}></div>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🏇</span>
                <span className="stat-label">Çeviklik</span>
                <div className="stat-bar">
                  <div className="stat-fill" style={{width: '95%'}}></div>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🛡️</span>
                <span className="stat-label">Savunma</span>
                <div className="stat-bar">
                  <div className="stat-fill" style={{width: '80%'}}></div>
                </div>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🧠</span>
                <span className="stat-label">Strateji</span>
                <div className="stat-bar">
                  <div className="stat-fill" style={{width: '85%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TurkishHeroPage;
