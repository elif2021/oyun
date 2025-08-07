import React, { useState } from "react";
import Lottie from "lottie-react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoRocketOutline } from "react-icons/io5";
import { IoPlayOutline } from "react-icons/io5";
import { PiRobotBold } from "react-icons/pi";
import cuteRobot from "../animations/Cute Robot.json";
import CharacterSelect from "./CharacterSelect";
import "./AppPage.css";

export default function AppPage({ user, onLogout }) {
  
  const [readyToPlay, setReadyToPlay] = useState(false);
  const [robotActive, setRobotActive] = useState(false);
  const [showContent, setShowContent] = useState(true); // 👈 Kart ve robot kontrol
  const [isLoading, setIsLoading] = useState(false); // � Loading durumu
  const [showCharacterSelect, setShowCharacterSelect] = useState(false);
   const [selectedCharacter, setSelectedCharacter] = useState(null); // Seçilen karakter

  // Karakter seçim ekranına geçiş
  const goToCharacterSelect = () => {
    console.log("Butona tıklandı! 🎮");
    setIsLoading(true); // Loading başlat
    
    // 1.5 saniye sonra karakter seçim ekranına geç
    setTimeout(() => {
      setShowCharacterSelect(true);
      setIsLoading(false);
    }, 1500);
  };

  // Karakter seçildiğinde geri dön
  const handleCharacterSelect = (character) => {
    console.log("Seçilen karakter:", character);
    setShowCharacterSelect(false);
  };

  // Eğer karakter seçim ekranı açıksa
  if (showCharacterSelect) {
    return <CharacterSelect user={user} onCharacterSelect={handleCharacterSelect} />;
  }
  // 🎬 Başlatma fonksiyonu: Butona tıklanır
  const handleStart = () => {
    setReadyToPlay(true); // ⏱️ Satürn animasyonları başlasın

    // 3.7s sonra robot animasyonu aktif olsun
    setTimeout(() => {
      setRobotActive(true);
    }, 3700);

    // 6s sonra robot sesi çal (robot geldikten sonra)
    setTimeout(() => {
      const robotSound = new Audio("/sounds/robot-intro-3s.mp3");
      robotSound.play().catch((e) => {
        console.warn("Ses çalma başarısız :", e);
      });
    }, 6000);
  };

  return (
    <div className="app-page-bg">
      {/* Başlat butonu */}
      {!readyToPlay && (
        <button onClick={handleStart} className="start-button">
          <IoPlayOutline className="play-icon" />
          Başla ve Robotu Çağır
          <PiRobotBold className="robot-icon" />
        </button>
      )}

      {/* Satürn animasyonları */}
      {readyToPlay && (
        <>
          <div className="saturn"></div>
          <div className="saturn-ring"></div>
          <div className="saturn-flare"></div>
        </>
      )}

      {/* Robot ve Kart */}
      {robotActive && showContent && (
        <>
          <div className="hero-robot">
            <Lottie animationData={cuteRobot} loop={true} />
          </div>

          <div className="app-card">
            <p className="typewriter-line delay-0">Autobot Komutanı {user}, Hoş Geldin!</p>
            <p className="typewriter-line delay-1">Zaman geldi...</p>
            <p className="typewriter-line delay-2">Karanlık yükseliyor.</p>
            <p className="typewriter-line delay-3">Ama senin içindeki ışık bundan güçlü.</p>
            <p className="typewriter-line delay-4">Bu bir savaş oyunu.</p>
            <p className="typewriter-line delay-5">Cybertron tehlikede, komutayı devral!</p>
            <p className="typewriter-line delay-6">Devam etmek için butona tıkla! </p>

            <button
              className={`logout-button ${isLoading ? 'loading' : ''}`}
              onClick={goToCharacterSelect}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <AiOutlineLoading3Quarters className="spinner" />
                  Geçiş yapılıyor...
                </>
              ) : (
                <>
                  <IoRocketOutline className="rocket-icon" />
                  Devam Et
                </>
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
