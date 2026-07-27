import React, { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { useNavigate } from "react-router-dom";

import robotAnimation from "../animations/Cute Robot.json";
import "./AppPage.css";

const LottieComponent = Lottie?.default ?? Lottie;

const ROBOT_PHASES = Object.freeze({
  IDLE: "idle",
  DARKENING: "darkening",
  INCOMING: "incoming",
  LANDING: "landing",
  SCANNING: "scanning",
  ACTIVE: "active"
});

export default function AppPage({ user }) {
  const [robotPhase, setRobotPhase] = useState(ROBOT_PHASES.IDLE);
  const [showMessages, setShowMessages] = useState(false);
  const [messageFinished, setMessageFinished] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const robotAudioRef = useRef(null);
  const timeoutRefs = useRef([]);
  const scanAnimationRef = useRef(null);

  const navigate = useNavigate();

  const aiMessages = [
    "Ben bu tesisin rehber birimiyim.",
    "Önceki kayıtlarının bulunmaması bir sorun değil.",
    "İlk etap yalnızca uyum sürecinin bir parçasıdır.",
    "Doğal tepkiler vermen yeterli olacaktır.",
    "Kendini zorlamana gerek yok.",
    "Sistem, ihtiyaçlarına uygun ortamı kendiliğinden hazırlayacaktır."
  ];

  const addTimeout = (callback, delay) => {
    const timeoutId = window.setTimeout(callback, delay);
    timeoutRefs.current.push(timeoutId);
  };

  const stopRobotAudio = () => {
    if (!robotAudioRef.current) {
      return;
    }

    robotAudioRef.current.pause();
    robotAudioRef.current.currentTime = 0;
    robotAudioRef.current = null;
  };
  const startSynchronization = (duration = 4400) => {
  const startTime = performance.now();

  const updateProgress = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min((elapsed / duration) * 100, 100);

    setSyncProgress(Math.round(progress));

    if (progress < 100) {
      scanAnimationRef.current =
        window.requestAnimationFrame(updateProgress);
    }
  };

  scanAnimationRef.current =
    window.requestAnimationFrame(updateProgress);
  };

  const handleActivateRobot = async () => {
  if (robotPhase !== ROBOT_PHASES.IDLE) {
    return;
  }

  setMessageFinished(false);
  setShowMessages(false);
  setSyncProgress(0);

  // Önce ekran kararır.
  setRobotPhase(ROBOT_PHASES.DARKENING);

  addTimeout(async () => {
    setRobotPhase(ROBOT_PHASES.INCOMING);

    const audio = new Audio("/sounds/robot-intro-3s.mp3");
    audio.volume = 0.75;
    audio.loop = false;

    robotAudioRef.current = audio;

    try {
      await audio.play();
    } catch (error) {
      console.warn("Robot giriş sesi oynatılamadı:", error);
    }
  }, 2500);

  addTimeout(() => {
    setRobotPhase(ROBOT_PHASES.LANDING);
  }, 4300);

  addTimeout(() => {
    setRobotPhase(ROBOT_PHASES.SCANNING);
    setSyncProgress(0);
    startSynchronization(4400);
  }, 5400);

  addTimeout(() => {
    setRobotPhase(ROBOT_PHASES.ACTIVE);
    setShowMessages(true);
  }, 9800);
};

  const handleEnterStage = () => {
    navigate("/character");
  };

  useEffect(() => {
  return () => {
    timeoutRefs.current.forEach((timeoutId) => {
      window.clearTimeout(timeoutId);
    });

    if (scanAnimationRef.current) {
      window.cancelAnimationFrame(scanAnimationRef.current);
    }

    stopRobotAudio();
  };
}, []);

  const isIdle = robotPhase === ROBOT_PHASES.IDLE;
  const isDarkening = robotPhase === ROBOT_PHASES.DARKENING;
  const isScanning = robotPhase === ROBOT_PHASES.SCANNING;
  const isActive = robotPhase === ROBOT_PHASES.ACTIVE;
  const shouldShowRobotScene = !isIdle && !isDarkening;

  return (
    <main
      className={`simulation-container phase-${robotPhase}`}
    >
      <div className="simulation-grid" aria-hidden="true" />
      <div className="simulation-vignette" aria-hidden="true" />
      <div
        className={`arrival-blackout blackout-${robotPhase}`}
        aria-hidden="true"
      />
      {isDarkening && (
        <div className="arrival-lock-message">
          DIŞ AYDINLATMA DEVRE DIŞI
        </div>
      )}

      {isIdle && (
        <section className="system-waiting-panel">
          <div className="system-code">
            TESİS AĞI // BAĞLANTI NOKTASI 07
          </div>

          <div className="connection-indicator">
            <span className="connection-dot" />
            DENEK SİNYALİ ALGILANDI
          </div>

          <h1>DENEK BAĞLANTISI KURULDU</h1>

          <p>
            Yetkili değerlendirme birimi bağlantı talep ediyor.
          </p>

          <p className="system-warning">
            Birim etkinleştirildiğinde değerlendirme protokolü
            otomatik olarak başlatılacaktır.
          </p>

          <button
            type="button"
            className="activate-unit-button"
            onClick={handleActivateRobot}
          >
            REHBER BİRİMİ ETKİNLEŞTİR
          </button>
        </section>
      )}

      {shouldShowRobotScene && (
        <section className="robot-arrival-scene">
          <div className="arrival-status">
            <span>GÖVDE AKTARIM PROTOKOLÜ</span>

            <span
              className={`arrival-status-value status-${robotPhase}`}
            >
              {robotPhase === ROBOT_PHASES.INCOMING &&
                "YAKLAŞIYOR"}

              {robotPhase === ROBOT_PHASES.LANDING &&
                "YERLEŞİYOR"}

              {robotPhase === ROBOT_PHASES.SCANNING &&
                "SENKRONİZE EDİLİYOR"}

              {robotPhase === ROBOT_PHASES.ACTIVE &&
                "AKTİF"}
            </span>
          </div>

          <div className="contact-layout">
            <div className="robot-station">
              <div className="robot-entry-path">
                <div className="robot-platform" />

                <LottieComponent
                  animationData={robotAnimation}
                  loop
                  className={`guide-robot robot-${robotPhase}`}
                />

                {robotPhase === ROBOT_PHASES.LANDING && (
                  <>
                    <div className="landing-flash" />
                    <div className="landing-impact-ring" />
                  </>
                )}

                {isScanning && (
                  <>
                    <div className="scan-ring scan-ring-one" />
                    <div className="scan-ring scan-ring-two" />
                    <div className="scan-line" />
                  </>
                )}

                {isActive && (
                  <div className="robot-active-glow" />
                )}
              </div>

              {(isScanning || isActive) && (
                <div className="synchronization-panel">
                  <div className="sync-header">
                    <span>GÖVDE SENKRONİZASYONU</span>
                    <span>{syncProgress}%</span>
                  </div>

                  <div className="sync-track">
                    <div
                      className="sync-fill"
                      style={{ width: `${syncProgress}%` }}
                    />
                  </div>

                  <div className="sync-details">
                    <span>OPTİK SİSTEM</span>
                    <span>
                      {syncProgress === 100
                        ? "ÇEVRİM İÇİ"
                        : "BAŞLATILIYOR"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {showMessages && (
              <div className="ai-dialogue">
                <div className="ai-header">
                  <span>REHBER BİRİM</span>
                  <span className="analysis-state">
                    GÖZLEM HAZIR
                  </span>
                </div>

                <div className="subject-record">
                <div className="record-header">
                  <span>DENEK KAYDI</span>
                  <span className="record-status">DOĞRULANDI</span>
                </div>

                <div className="record-grid">
                  <div className="record-item">
                    <span className="record-label">BAĞLANTI</span>
                    <strong>BAŞARILI</strong>
                  </div>

                  <div className="record-item">
                    <span className="record-label">ÇAĞRI ADI</span>
                    <strong>{user || "BİLİNMİYOR"}</strong>
                  </div>

                  <div className="record-item">
                    <span className="record-label">ÖNCEKİ KAYITLAR</span>
                    <strong>BULUNAMADI</strong>
                  </div>

                  <div className="record-item">
                    <span className="record-label">DEĞERLENDİRME</span>
                    <strong>HAZIR</strong>
                  </div>
                </div>
              </div>

              <div className="ai-transmission-header">
                <span className="transmission-dot" />
                REHBER BİRİM İLETİŞİMİ
              </div>

                <div className="ai-message-list">
                  {aiMessages.map((message, index) => {
                    const isLast =
                      index === aiMessages.length - 1;

                    return (
                      <p
                        key={`${index}-${message}`}
                        className={`ai-message ai-message-${index}`}
                        onAnimationEnd={
                          isLast
                            ? () => setMessageFinished(true)
                            : undefined
                        }
                      >
                        <span className="message-prefix" aria-hidden="true">
                          &gt;
                        </span>
                        <span>{message}</span>
                      </p>
                    );
                  })}
                </div>

                {messageFinished && (
                  <button
                    type="button"
                    className="enter-stage-button"
                    onClick={handleEnterStage}
                  >
                    SAVAŞ BİRİMİNİ YAPILANDIR
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}