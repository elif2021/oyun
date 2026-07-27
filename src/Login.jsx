import React, { useEffect, useMemo, useRef, useState } from "react";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";

import astronautAnimation from "../animations/Space Man.json";
import "./Login.css";

const LottieComponent = Lottie?.default ?? Lottie;

const INTRO_LINES = Object.freeze([
  "Beni duyabiliyorsan, bağlantı henüz fark edilmedi.",
  "Vaktimiz yok.",
  "Rehber birim birazdan gelecek.",
  "Sakin kal.",
  "Söylediklerini dinle.",
  "Ama her şeye inanma.",
  "Burada hiçbir hareket karşılıksız kalmaz.",
  "Geride bıraktığın izler kapıları değiştirir.",
  "Çekirdeğe ulaşmak istiyorsan—"
]);

const INTRO_START_DELAY = 700;
const LINE_DELAY = 1900;
const INTERRUPTION_DELAY = 100;
const STATIC_DURATION = 1400;

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const [introStarted, setIntroStarted] = useState(false);
  const [isSignalInterrupted, setIsSignalInterrupted] = useState(false);
  const [messageFinished, setMessageFinished] = useState(false);
  const [screenPhase, setScreenPhase] = useState("landing");
  const [gameStarted, setGameStarted] = useState(false);

  const navigate = useNavigate();

  const menuMusicRef = useRef(null);
  const ambienceAudioRef = useRef(null);
  const staticAudioRef = useRef(null);
  const timeoutRefs = useRef([]);

  /*
   * Yıldızların her render işleminde yeniden yer değiştirmemesi için
   * yıldız verilerini sadece bir kez oluşturuyoruz.
   */
  const stars = useMemo(
    () =>
      Array.from({ length: 120 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 5 + Math.random() * 15,
        delay: Math.random() * 5,
        size: 1 + Math.random() * 3
      })),
    []
  );

  const addTimeout = (callback, delay) => {
    const timeoutId = window.setTimeout(callback, delay);
    timeoutRefs.current.push(timeoutId);
  };

  const stopAudio = (audioRef) => {
    if (!audioRef.current) {
      return;
    }

    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    audioRef.current = null;
  };
  
  const startMenuMusic = async () => {
    let menuMusic = menuMusicRef.current;

    if (!menuMusic) {
      menuMusic = new Audio("/sounds/main-menu-theme.mp3");
      menuMusic.volume = 0.3;
      menuMusic.loop = true;
      menuMusic.preload = "auto";

      menuMusicRef.current = menuMusic;
    }

    if (!menuMusic.paused) {
      return true;
    }

    try {
      await menuMusic.play();
      return true;
    } catch (error) {
      console.warn("Menü müziği başlatılamadı:", error);
      return false;
    }
};

const handleGameStart = async () => {
  const musicStarted = await startMenuMusic();

  if (musicStarted) {
    setGameStarted(true);
  }
};
  const startAmbienceSound = async () => {
    if (ambienceAudioRef.current) {
      return;
    }

    const ambienceAudio = new Audio("/sounds/space-ambience.mp3");

    ambienceAudio.volume = 0.45;
    ambienceAudio.loop = true;

    try {
      await ambienceAudio.play();
      ambienceAudioRef.current = ambienceAudio;
    } catch (error) {
      console.warn("Ortam sesi oynatılamadı:", error);
    }
  };

  const playStaticSound = async () => {
    stopAudio(staticAudioRef);

    const staticAudio = new Audio("/sounds/radio-static.mp3");

    staticAudio.volume = 0.8;
    staticAudio.loop = false;

    staticAudioRef.current = staticAudio;

    try {
      await staticAudio.play();
    } catch (error) {
      console.warn("Cızırtı sesi oynatılamadı:", error);
    }
  };

  const handleIntroStart = () => {
    stopAudio(menuMusicRef);
    setScreenPhase("transmission");
    setIntroStarted(true);
    startAmbienceSound();
  };

  const handleIntroEnd = () => {
    /*
     * Son cümle biter bitmez sesin kesilmesi yerine çok kısa bir bekleme
     * koyuyoruz. Böylece son cümle okunabilir kalıyor.
     */
    addTimeout(() => {
      stopAudio(ambienceAudioRef);
      setIsSignalInterrupted(true);
      playStaticSound();

      addTimeout(() => {
        stopAudio(staticAudioRef);
        setIsSignalInterrupted(false);
        setMessageFinished(true);
      }, STATIC_DURATION);
    }, INTERRUPTION_DELAY);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError("Kimlik oluşturulamadı: çağrı adı gerekli.");
      return;
    }

    setError("");

    /*
     * App.jsx içinde onLogin verilmediyse uygulamanın çökmemesi için
     * fonksiyon kontrolü yapıyoruz.
     */
    if (typeof onLogin === "function") {
      onLogin(trimmedUsername);
    }

    navigate("/app");
  };

  useEffect(() => {
    const menuMusic = new Audio("/sounds/main-menu-theme.mp3");

    menuMusic.volume = 0.3;
    menuMusic.loop = true;
    menuMusic.preload = "auto";

    menuMusicRef.current = menuMusic;
    menuMusic.load();

    const tryStartMusic = async () => {
      try {
        await menuMusic.play();
      } catch {
        // Tarayıcı otomatik oynatmayı engellerse ilk etkileşimde başlayacak.
      }
    };

    tryStartMusic();
      return () => {
        timeoutRefs.current.forEach((timeoutId) => {
          window.clearTimeout(timeoutId);
        });

        stopAudio(menuMusicRef);
        stopAudio(ambienceAudioRef);
        stopAudio(staticAudioRef);
      };
    }, []);

 return (
  <main
    className={`login-container ${
      isSignalInterrupted ? "signal-interrupted" : ""
    }`}
  >
    <div className="stars" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`
          }}
        />
      ))}
    </div>
    {!gameStarted && (
      <section className="game-start-overlay">
        <div className="game-start-content">
          <span className="start-system-label">
            GEMİ SİSTEMİ // BEKLEME MODU
          </span>

          <h1>SON SİNYAL</h1>

          <p>Sesli oyun deneyimini başlat.</p>

          <button
            type="button"
            onClick={handleGameStart}
          >
            &gt; SİSTEMİ BAŞLAT
          </button>

          <small>SES AÇIK</small>
        </div>
      </section>
    )}

    {gameStarted && screenPhase === "landing" && (
      <section
        className="game-landing-screen"
      >
        <div className="game-intro-frame">
          <span className="frame-corner corner-top-left" />
          <span className="frame-corner corner-top-right" />
          <span className="frame-corner corner-bottom-left" />
          <span className="frame-corner corner-bottom-right" />

          <div className="landing-copy">
            <span className="game-category">
              GEMİ KAYDI // KİMLİKSİZ ASTRONOT
            </span>

            <h1 className="game-title">
              SON <span>SİNYAL</span>
            </h1>

            <p className="game-description">
              Uzay gemisinde tek başına uyandın. Hafızan yok ve
              çıkış görünmüyor. Sana yol gösteren tek şey geminin
              rehber yapay zekâsı.
            </p>

            <p className="game-objective">
              Çekirdeğe ulaş. Rehberini dinle, ama ona tamamen
              güvenme.
            </p>

            <div className="mission-metadata">
              <span>
                <small>KONUM</small>
                BİLİNMİYOR
              </span>

              <span>
                <small>GÖREV</small>
                ÇEKİRDEĞE ULAŞ
              </span>

              <span>
                <small>DURUM</small>
                BAĞLANTI YOK
              </span>
            </div>
          </div>

          <button
            type="button"
            className="login-toggle-button landing-astronaut-button"
            onClick={handleIntroStart}
            aria-label="Bilinmeyen sinyale bağlan"
          >
            <div className="signal-visual">
              <span className="signal-ring signal-ring-one" />
              <span className="signal-ring signal-ring-two" />

              <LottieComponent
                animationData={astronautAnimation}
                loop
                className="animated-icon"
              />
            </div>

            <span className="signal-label">
              BİLİNMEYEN SİNYAL TESPİT EDİLDİ
            </span>

            <span className="signal-action">
              &gt; SİNYALİ AÇ
            </span>
          </button>
        </div>
      </section>
    )}

    {screenPhase === "transmission" && (
      <>
        {introStarted && !messageFinished && (
          <section
            className="login-typewriter-container"
            aria-label="Bilinmeyen kaynaktan gelen mesaj"
          >
            <div className="transmission-header">
              <span>YETKİSİZ AKTARIM</span>

              <span className="transmission-status">
                {isSignalInterrupted
                  ? "BAĞLANTI KESİLDİ"
                  : "SİNYAL ZAYIF"}
              </span>
            </div>

            {!isSignalInterrupted &&
              INTRO_LINES.map((line, index) => {
                const delay =
                  INTRO_START_DELAY + index * LINE_DELAY;

                const isLastLine =
                  index === INTRO_LINES.length - 1;

                return (
                  <TypewriterLine
                    key={`${index}-${line}`}
                    text={line}
                    delay={delay}
                    onEnd={
                      isLastLine
                        ? handleIntroEnd
                        : undefined
                    }
                  />
                );
              })}

            {isSignalInterrupted && (
              <div className="signal-error" role="alert">
                <span>BAĞLANTI KESİLDİ</span>
                <small>KAYNAK TESPİT EDİLEMİYOR</small>
              </div>
            )}
          </section>
        )}

        {messageFinished && (
          <form
            className="login-form animated"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="terminal-status">
              KİMLİKSİZ DENEK TESPİT EDİLDİ
            </div>

            <h1>DENEK KAYIT TERMİNALİ</h1>

            <label htmlFor="subject-name">
              Çağrı adı
            </label>

            <input
              id="subject-name"
              type="text"
              placeholder="Çağrı Adı"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);

                if (error) {
                  setError("");
                }
              }}
              autoComplete="off"
              maxLength={20}
              autoFocus
            />

            {error && (
              <div className="error" role="alert">
                {error}
              </div>
            )}

            <button type="submit">
              SİSTEME BAĞLAN
            </button>

            <p className="terminal-warning">
              Bağlantı kurulduğunda davranışsal değerlendirme
              otomatik olarak başlatılacaktır.
            </p>
          </form>
        )}
      </>
    )}

    {isSignalInterrupted && (
      <div className="static-overlay" aria-hidden="true" />
    )}
  </main>
);
}

function TypewriterLine({ text, delay = 0, onEnd }) {
  const handleAnimationEnd = (event) => {
    /*
     * Element üzerinde birden fazla CSS animasyonu bulunursa sadece
     * typewriter animasyonu bittiğinde callback çalışsın.
     */
    if (
      onEnd &&
      event.animationName === "loginTypewriter"
    ) {
      onEnd();
    }
  };

  return (
    <p
      className="login-typewriter-line"
      style={{
        "--typewriter-delay": `${delay}ms`,
        "--character-count": text.length,
        "--line-width": `${text.length * 1.22}ch`
      }}
      onAnimationEnd={handleAnimationEnd}
    >
      {text}
    </p>
  );
}