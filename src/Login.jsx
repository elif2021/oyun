import React, { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";
import astronautAnimation from "../animations/Space Man.json";
import "./Login.css";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [messageFinished, setMessageFinished] = useState(false);
  const [hasPlayedSound, setHasPlayedSound] = useState(false);
  const navigate = useNavigate();

  const audioRef = useRef(null); // 🔊 Ses referansı

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Kullanıcı adı ve şifre gereklidir.");
      return;
    }
    setError("");
    onLogin(username);
    navigate("/app");
  };

  const TypewriterLine = ({ text, delay = 0, onEnd }) => {
    return (
      <p className="typewriter-line">
        {text.split("").map((char, index, array) => (
          <span
            key={index}
            className="typewriter-char"
            style={{ animationDelay: `${delay + index * charSpeed}ms` }}
            onAnimationEnd={
              index === array.length - 1 && onEnd
                ? () => setTimeout(onEnd, 1000)
                : undefined
            }
          >
            {char}
          </span>
        ))}
      </p>
    );
  };

  // === Ayarlanabilir Değerler ===
  const baseDelay = 4000;
  const charSpeed = 20;
  const lines = [
    "Evrenin sırları vardır, çözmememiz gereken...",
    "Ama kim olduğumuz ve neden burada olduğumuz bunlardan değildir.",
    "O cevaplar, içimizdedir.",
    "Ben Optimus Prime.",
    "Ve bu mesajı yıldızlar arasında saklanan tüm Otobotlara gönderiyorum...",
    "Buradayız. Bekliyoruz.",
  ];

  // === Yazı başlarken sesi başlat, login gelince durdur
  useEffect(() => {
    if (showForm && !messageFinished && !hasPlayedSound) {
      const audio = new Audio("/sounds/space-ambience.mp3");
      audio.volume = 0.5;
      audio.loop = true;
      audio
        .play()
        .then(() => {
          audioRef.current = audio;
          setHasPlayedSound(true);
        })
        .catch((err) =>
          console.warn("Tarayıcı otomatik oynatmaya izin vermedi:", err)
        );
    }

    if (messageFinished && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  }, [showForm, messageFinished, hasPlayedSound]);

  return (
    <div className="login-container">
      {/* === Yıldızlar === */}
      <div className="stars">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-${Math.random() * 100}px`,
              animationDuration: `${5 + Math.random() * 15}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* === Başlangıçta ikon görünür === */}
      {!showForm && !messageFinished && (
        <button
          className="login-toggle-button"
          onClick={() => setShowForm(true)}
          aria-label="Giriş Panelini Aç"
        >
          <Lottie
            animationData={astronautAnimation}
            loop={true}
            className="animated-icon"
          />
        </button>
      )}

      {/* === Yazı satır satır yazdırılır === */}
      {showForm && !messageFinished && (
        <div className="transformer-typewriter">
          {lines.map((line, index) => {
            const delay = index * baseDelay;
            const isLast = index === lines.length - 1;
            return (
              <TypewriterLine
                key={index}
                text={line}
                delay={delay}
                onEnd={isLast ? () => setMessageFinished(true) : undefined}
              />
            );
          })}
        </div>
      )}

      {/* === Yazı bitince login açılır === */}
      {messageFinished && (
        <form className="login-form animated" onSubmit={handleSubmit}>
          <h2>Oyun Girişi</h2>
          <input
            type="text"
            placeholder="Kullanıcı Adı"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <div className="error">{error}</div>}
          <button type="submit">Giriş Yap</button>
        </form>
      )}
    </div>
  );
}
