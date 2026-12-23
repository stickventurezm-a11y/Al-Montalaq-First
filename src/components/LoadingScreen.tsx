import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { OFFERS_CONTENT } from '../data/offersContent';
import { CARS_CONTENT } from '../data/carsContent';
import { type ContactLang } from '../data/contactContent';

export interface LoadingScreenProps {
  lang: ContactLang;
  onComplete: () => void;
}

const MIN_DISPLAY_MS = 1200;
const MAX_DISPLAY_MS = 5000;
const REV_DURATION_MS = 1100;
const EXIT_DURATION_MS = 520;

// Supercar wide 210-degree horizon HUD geometry
const CX = 170;
const CY = 166;
const OUTER_R = 136;
const START_DEG = -105;
const SWEEP_DEG = 210;
const OUTER_ARC_LENGTH = 2 * Math.PI * OUTER_R * (SWEEP_DEG / 360); // ~498.47
const SEGMENT_COUNT = 28;
const SHIFT_LED_COUNT = 7;

// Keep background preload references alive so browser finishes downloading & caching everything
// even after the loading screen closes.
const backgroundPreloadQueue: HTMLImageElement[] = [];
let hasStartedBackgroundPreload = false;

function collectSiteAssetUrls(): string[] {
  const urls = new Set<string>([
    '/assets/aistudio/image_38b58fb5.png',
    '/assets/alsadara-hero-car.webp',
    '/assets/aistudio/72903a75-d22b-43f4-9bc9-1982f4898086_7e095d6b.png',
  ]);

  for (const offer of OFFERS_CONTENT.ar.offers) {
    if (offer.image) urls.add(offer.image);
    for (const photo of offer.gallery) {
      if (photo.src) urls.add(photo.src);
    }
  }

  for (const car of CARS_CONTENT.ar.cars) {
    if (car.image) urls.add(car.image);
    for (const photo of car.gallery) {
      if (photo.src) urls.add(photo.src);
    }
  }

  return Array.from(urls);
}

function preloadImage(url: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    backgroundPreloadQueue.push(img);
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = url;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    }
  });
}

function waitForWindowLoad(): Promise<void> {
  if (typeof document === 'undefined' || document.readyState === 'complete') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const onLoad = () => {
      window.removeEventListener('load', onLoad);
      resolve();
    };
    window.addEventListener('load', onLoad, { once: true });
  });
}

function waitForFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return Promise.resolve();
  }
  return document.fonts.ready.then(() => undefined).catch(() => undefined);
}

/** Realistic throttle-blip / redline rev-limiter bounce waveform (تفتفة / تدعيس).
 *  Returns RPM ratio in [0, 1] and instantaneous shake intensity in [0, 1]. */
function sampleRevLimiter(t: number): { value: number; shake: number; flash: boolean } {
  // t in [0, 1] over REV_DURATION_MS
  const keyframes: [number, number][] = [
    [0.0, 0.94],
    [0.14, 1.0],  // First hard pull hits limiter
    [0.24, 0.81], // Throttle cut drop
    [0.36, 0.99], // Second punch
    [0.45, 0.86], // Crisp bounce
    [0.57, 1.0],  // Third scream
    [0.65, 0.9],  // Rapid flutter
    [0.74, 1.0],  // Limiter hit
    [0.82, 0.93], // Micro bounce
    [0.92, 1.0],  // Final hold at max
    [1.0, 1.0],
  ];

  let value = 1;
  for (let i = 0; i < keyframes.length - 1; i++) {
    const [t0, v0] = keyframes[i];
    const [t1, v1] = keyframes[i + 1];
    if (t >= t0 && t <= t1) {
      const local = (t - t0) / (t1 - t0);
      // Punchy ease-out upward, sharper drop on limiter cut
      const eased = v1 > v0 ? 1 - Math.pow(1 - local, 2.4) : Math.pow(local, 1.5);
      value = v0 + (v1 - v0) * eased;
      break;
    }
  }

  const nearLimiter = value >= 0.94;
  const flash = nearLimiter && Math.floor(t * 16) % 2 === 0;
  const shake = nearLimiter ? (value - 0.92) / 0.08 : 0;

  return { value, shake, flash };
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/** Lightweight multi-layered Web Audio V8/V10 engine synthesizer synced to live RPM. */
interface EngineAudioHandle {
  ctx: AudioContext;
  update: (rpmRatio: number, isRevving: boolean, muted: boolean, limiterCut: boolean) => void;
  triggerPop: () => void;
  unlock: () => Promise<boolean>;
  dispose: () => void;
}

function makeSaturationCurve(amount = 28): Float32Array<ArrayBuffer> {
  const samples = 256;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * amount) * 0.85;
  }
  return curve;
}

function createEngineAudio(): EngineAudioHandle | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  let ctx: AudioContext;
  try {
    ctx = new AudioCtx();
  } catch {
    return null;
  }

  // Output chain: saturation -> resonant low-pass exhaust filter -> master gain
  const masterGain = ctx.createGain();
  masterGain.gain.value = 0.0001;
  masterGain.connect(ctx.destination);

  const exhaustFilter = ctx.createBiquadFilter();
  exhaustFilter.type = 'lowpass';
  exhaustFilter.frequency.value = 220;
  exhaustFilter.Q.value = 3.2;
  exhaustFilter.connect(masterGain);

  const shaper = ctx.createWaveShaper();
  shaper.curve = makeSaturationCurve(3.4);
  shaper.oversample = '2x';
  shaper.connect(exhaustFilter);

  const engineBus = ctx.createGain();
  engineBus.gain.value = 0.72;
  engineBus.connect(shaper);

  // Layer 1: Deep V8 sub-rumble
  const subOsc = ctx.createOscillator();
  subOsc.type = 'triangle';
  subOsc.frequency.value = 24;
  const subGain = ctx.createGain();
  subGain.gain.value = 0.55;
  subOsc.connect(subGain).connect(engineBus);

  // Layer 2: Primary sawtooth firing tone
  const mainOsc = ctx.createOscillator();
  mainOsc.type = 'sawtooth';
  mainOsc.frequency.value = 42;
  const mainGain = ctx.createGain();
  mainGain.gain.value = 0.42;
  mainOsc.connect(mainGain).connect(engineBus);

  // Layer 3: Slightly detuned harmonic twin for muscular cylinder texture
  const twinOsc = ctx.createOscillator();
  twinOsc.type = 'sawtooth';
  twinOsc.frequency.value = 42.3;
  twinOsc.detune.value = 7;
  const twinGain = ctx.createGain();
  twinGain.gain.value = 0.34;
  twinOsc.connect(twinGain).connect(engineBus);

  // Layer 4: Aggressive metallic upper fifth harmonic rising with RPM
  const fifthOsc = ctx.createOscillator();
  fifthOsc.type = 'sawtooth';
  fifthOsc.frequency.value = 63;
  const fifthGain = ctx.createGain();
  fifthGain.gain.value = 0.14;
  fifthOsc.connect(fifthGain).connect(engineBus);

  // Layer 5: Continuous exhaust air / intake hiss noise buffer
  const noiseLen = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) {
    noiseData[i] = Math.random() * 2 - 1;
  }

  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.value = 480;
  noiseFilter.Q.value = 1.4;

  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.04;
  noiseSource.connect(noiseFilter).connect(noiseGain).connect(exhaustFilter);

  subOsc.start();
  mainOsc.start();
  twinOsc.start();
  fifthOsc.start();
  noiseSource.start();

  let disposed = false;
  let lastPopTime = 0;

  return {
    ctx,
    unlock: async () => {
      if (disposed) return false;
      try {
        if (ctx.state !== 'running') {
          await ctx.resume();
        }
        return ctx.state === 'running';
      } catch {
        return false;
      }
    },
    update: (rpmRatio: number, isRevving: boolean, muted: boolean, limiterCut: boolean) => {
      if (disposed || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      const clamped = Math.max(0, Math.min(1, rpmRatio));

      // Muscular deep frequency curve (36 Hz idle -> 178 Hz howling redline)
      const baseFreq = 36 + Math.pow(clamped, 1.08) * 142;
      mainOsc.frequency.setTargetAtTime(baseFreq, t, 0.025);
      twinOsc.frequency.setTargetAtTime(baseFreq * 1.008, t, 0.025);
      subOsc.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.025);
      fifthOsc.frequency.setTargetAtTime(baseFreq * 1.5, t, 0.025);

      // Harmonics open aggressively under load
      fifthGain.gain.setTargetAtTime(0.1 + clamped * 0.24, t, 0.03);

      // Exhaust filter sweeps wide toward redline
      const cutoff = 180 + Math.pow(clamped, 1.35) * (isRevving ? 2650 : 2100);
      exhaustFilter.frequency.setTargetAtTime(cutoff, t, 0.03);
      exhaustFilter.Q.setTargetAtTime(2.6 + clamped * 2.2, t, 0.04);

      // Intake / exhaust whoosh noise
      noiseFilter.frequency.setTargetAtTime(340 + clamped * 1650, t, 0.04);
      noiseGain.gain.setTargetAtTime(muted ? 0.0001 : 0.03 + clamped * 0.14, t, 0.03);

      // Master volume with sharp fuel-cut stutter during redline rev-limiter bounce
      const targetVol = muted
        ? 0.0001
        : limiterCut
          ? 0.045
          : 0.12 + clamped * (isRevving ? 0.24 : 0.18);
      masterGain.gain.setTargetAtTime(targetVol, t, limiterCut ? 0.012 : 0.035);
    },
    triggerPop: () => {
      if (disposed || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (t - lastPopTime < 0.09) return;
      lastPopTime = t;

      // Crisp short exhaust backfire crackle burst
      const popSource = ctx.createBufferSource();
      popSource.buffer = noiseBuffer;
      const popFilter = ctx.createBiquadFilter();
      popFilter.type = 'bandpass';
      popFilter.frequency.setValueAtTime(280 + Math.random() * 140, t);
      popFilter.Q.value = 1.6;
      const popGain = ctx.createGain();
      popGain.gain.setValueAtTime(0.26, t);
      popGain.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

      popSource.connect(popFilter).connect(popGain).connect(masterGain);
      popSource.start(t, Math.random() * 1.2, 0.09);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      try {
        const t = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), t);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
        window.setTimeout(() => {
          try {
            subOsc.stop();
            mainOsc.stop();
            twinOsc.stop();
            fifthOsc.stop();
            noiseSource.stop();
            ctx.close().catch(() => undefined);
          } catch {
            // Already closed
          }
        }, 170);
      } catch {
        // Ignore teardown errors
      }
    },
  };
}

export function LoadingScreen({ lang, onComplete }: LoadingScreenProps) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const [gaugeValue, setGaugeValue] = useState(0);
  const [isRevving, setIsRevving] = useState(false);
  const [revFlash, setRevFlash] = useState(false);
  const [revShake, setRevShake] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [awaitingSoundStart, setAwaitingSoundStart] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [audioRunning, setAudioRunning] = useState(false);

  const targetProgressRef = useRef(0);
  const isMutedRef = useRef(false);
  const engineAudioRef = useRef<EngineAudioHandle | null>(null);
  const isArabic = lang === 'ar';

  // Keep ref in sync with toggle state without restarting loader effect
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const handleToggleAudio = () => {
    const engine = engineAudioRef.current;
    if (isMuted || !audioRunning) {
      setIsMuted(false);
      isMutedRef.current = false;
      if (engine) {
        engine.unlock().then((ok) => {
          setAudioRunning(ok);
        });
      }
    } else {
      setIsMuted(true);
      isMutedRef.current = true;
    }
  };

  const handleStartWithSound = () => {
    setIsMuted(false);
    isMutedRef.current = false;
    const engine = engineAudioRef.current ?? createEngineAudio();
    engineAudioRef.current = engine;
    if (engine) {
      if (engine.ctx.state === 'running') {
        setAudioRunning(true);
      } else {
        engine.unlock().then((ok) => {
          setAudioRunning(ok);
        });
      }
    }
    setAwaitingSoundStart(false);
  };

  useEffect(() => {
    if (awaitingSoundStart) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    let cancelled = false;
    let phase: 'loading' | 'revving' | 'exiting' = 'loading';
    let revStartTime = 0;
    let smoothLoad = 0;
    let smoothGauge = 0;
    let prevRevValue = 0;
    let lastFrameTime = performance.now();
    let rafId = 0;
    let exitTimer: number | undefined;
    let unmountTimer: number | undefined;
    let capTimer: number | undefined;
    let readyToRev = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Reuse the AudioContext unlocked by the user's tap (or create one as fallback)
    const engine = engineAudioRef.current ?? createEngineAudio();
    engineAudioRef.current = engine;
    if (engine) {
      if (engine.ctx.state === 'running') {
        setAudioRunning(true);
      } else {
        engine.unlock().then((ok) => {
          if (!cancelled) setAudioRunning(ok);
        });
      }
    }

    // Unlock audio automatically on first user gesture if browser autoplay policy paused it
    const handleFirstGesture = () => {
      if (engine && !isMutedRef.current) {
        engine.unlock().then((ok) => {
          if (!cancelled) setAudioRunning(ok);
        });
      }
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });

    const startedAt = performance.now();
    const assetUrls = collectSiteAssetUrls();
    const totalTasks = assetUrls.length + 2;
    let completedTasks = 0;

    const markTaskDone = () => {
      if (cancelled) return;
      completedTasks += 1;
      targetProgressRef.current = Math.min(1, completedTasks / totalTasks);
    };

    // Keep preloading all assets cleanly in background
    const imagePromises = hasStartedBackgroundPreload
      ? []
      : assetUrls.map((url) => preloadImage(url).finally(markTaskDone));
    hasStartedBackgroundPreload = true;

    const fontsPromise = waitForFonts().finally(markTaskDone);
    const windowLoadPromise = waitForWindowLoad().finally(markTaskDone);

    const triggerExit = () => {
      if (cancelled || phase === 'exiting') return;
      phase = 'exiting';
      setIsRevving(false);
      setRevFlash(false);
      setRevShake(0);
      setDisplayProgress(1);
      setGaugeValue(1);
      engine?.dispose();
      setIsExiting(true);
      document.body.style.overflow = prevOverflow;

      unmountTimer = window.setTimeout(() => {
        if (!cancelled) onComplete();
      }, EXIT_DURATION_MS);
    };

    const startRevSequence = (now: number) => {
      if (cancelled || phase !== 'loading') return;
      phase = 'revving';
      revStartTime = now;
      prevRevValue = smoothGauge;
      if (capTimer) window.clearTimeout(capTimer);
      setIsRevving(true);
    };

    // Check if user prefers reduced motion
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    // 60fps silky spring/damping loop — zero sudden jumps
    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      if (phase === 'loading') {
        // Gentle minimum cruise floor during loading so gauge glides alive from frame 1
        const elapsedSec = (now - startedAt) / 1000;
        const gentleCruise = Math.min(0.88, 1 - Math.exp(-elapsedSec * 1.15));
        const desiredTarget = readyToRev
          ? 1
          : Math.max(targetProgressRef.current * 0.96, gentleCruise * 0.85);

        // Smooth exponential damping — eliminates all jerky steps
        const followRate = readyToRev ? 7.5 : 4.2;
        const factor = 1 - Math.exp(-dt * followRate);
        smoothLoad += (desiredTarget - smoothLoad) * factor;
        smoothGauge += (desiredTarget - smoothGauge) * factor;

        setDisplayProgress(Math.min(1, smoothLoad));
        setGaugeValue(Math.min(1, smoothGauge));

        // Drive engine sound smoothly at exact gauge RPM
        engine?.update(smoothGauge, false, isMutedRef.current, false);

        // Once loaded & minimum display elapsed & gauge smoothly reached >= 94%, launch the Rev!
        if (readyToRev && now - startedAt >= MIN_DISPLAY_MS && smoothGauge >= 0.93) {
          if (prefersReduced) {
            triggerExit();
            return;
          }
          startRevSequence(now);
        }
      } else if (phase === 'revving') {
        const revT = Math.min(1, (now - revStartTime) / REV_DURATION_MS);
        const { value, shake, flash } = sampleRevLimiter(revT);

        // Trigger authentic fuel-cut & exhaust backfire pop on rapid redline drops
        const delta = value - prevRevValue;
        const limiterCut = delta < -0.012;
        if (limiterCut && !isMutedRef.current && value > 0.82) {
          engine?.triggerPop();
        }
        prevRevValue = value;

        setDisplayProgress(1);
        setGaugeValue(value);
        setRevShake(shake);
        setRevFlash(flash);

        // Sync roaring V8/V10 limiter bounce sound directly to visual needle
        engine?.update(value, true, isMutedRef.current, limiterCut);

        if (revT >= 1) {
          exitTimer = window.setTimeout(triggerExit, 90);
          return;
        }
      }

      if (phase !== 'exiting') {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    // Hard cap after MAX_DISPLAY_MS (still plays crisp rev sequence unless reduced motion)
    capTimer = window.setTimeout(() => {
      targetProgressRef.current = 1;
      readyToRev = true;
    }, Math.max(400, MAX_DISPLAY_MS - REV_DURATION_MS));

    Promise.all([...imagePromises, fontsPromise, windowLoadPromise]).finally(() => {
      targetProgressRef.current = 1;
      readyToRev = true;
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      engine?.dispose();
      engineAudioRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
      if (capTimer) window.clearTimeout(capTimer);
    };
  }, [onComplete, awaitingSoundStart]);

  const clampedGauge = Math.max(0, Math.min(1, gaugeValue));
  const clampedProgress = Math.max(0, Math.min(1, displayProgress));
  const percent = Math.round(clampedProgress * 100);
  const speed = Math.round(clampedGauge * 240);
  const rpm = (0.8 + clampedGauge * 8.2).toFixed(1);
  const outerDashOffset = OUTER_ARC_LENGTH * (1 - clampedGauge);
  const leadDeg = START_DEG + clampedGauge * SWEEP_DEG;
  const leadPt = polarToCartesian(CX, CY, OUTER_R, leadDeg);
  const arcStart = polarToCartesian(CX, CY, OUTER_R, START_DEG);
  const arcEnd = polarToCartesian(CX, CY, OUTER_R, START_DEG + SWEEP_DEG);

  // Subtle high-frequency engine tremor synced to rev-limiter hits
  const shakeX = isRevving && revShake > 0 ? Math.sin(performance.now() * 0.14) * revShake * 2.2 : 0;
  const shakeY = isRevving && revShake > 0 ? Math.cos(performance.now() * 0.19) * revShake * 1.4 : 0;

  if (awaitingSoundStart) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={isArabic ? 'إزالة كتم الصوت' : 'Unmute sound'}
        dir={isArabic ? 'rtl' : 'ltr'}
        className="alsadara-loader-overlay fixed inset-0 z-[200] flex flex-col items-center justify-center px-6"
        style={{
          fontFamily: isArabic
            ? '"Cairo", system-ui, -apple-system, sans-serif'
            : '"Inter", system-ui, -apple-system, sans-serif',
        }}
      >
        <div className="alsadara-loader-content flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleStartWithSound}
            aria-label={isArabic ? 'اضغط لإزالة كتم الصوت' : 'Tap to unmute sound'}
            className="group relative flex h-24 w-24 cursor-pointer items-center justify-center rounded-full border-2 border-[#0A0A0A]/80 text-[#0A0A0A] shadow-[0_22px_50px_-16px_rgba(200,106,43,0.65)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86A2B] sm:h-28 sm:w-28"
            style={{
              background:
                'linear-gradient(135deg, #F3A86E 0%, #E38A4B 52%, #C86A2B 100%)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full border-2 border-[#C86A2B]/35 transition-transform duration-300 group-hover:scale-105"
            />
            <VolumeX className="h-10 w-10 text-[#0A0A0A] sm:h-12 sm:w-12" strokeWidth={2.2} />
          </button>

          <p className="mt-7 text-[17px] font-black tracking-tight text-[#0A0A0A] sm:text-[20px]">
            {isArabic ? 'اضغط لإزالة كتم الصوت' : 'Tap to unmute sound'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={isArabic ? 'يرجى الانتظار' : 'Please wait'}
      dir={isArabic ? 'rtl' : 'ltr'}
      className={`alsadara-loader-overlay fixed inset-0 z-[200] flex flex-col items-center justify-center px-6 ${
        isExiting ? 'alsadara-loader-exit pointer-events-none' : ''
      }`}
      style={{
        fontFamily: isArabic
          ? '"Cairo", system-ui, -apple-system, sans-serif'
          : '"Inter", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Sleek Floating Mute / Enable Engine Sound Toggle */}
      <button
        type="button"
        onClick={handleToggleAudio}
        aria-label={
          isMuted || !audioRunning
            ? isArabic
              ? 'تشغيل صوت المحرك'
              : 'Enable engine sound'
            : isArabic
              ? 'كتم صوت المحرك'
              : 'Mute engine sound'
        }
        aria-pressed={!isMuted && audioRunning}
        className="fixed top-5 end-5 z-[210] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0A0A0A]/15 bg-white/75 text-[#0A0A0A] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.22)] backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#E38A4B] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E38A4B] active:scale-95 sm:top-7 sm:end-7 sm:h-11 sm:w-11"
      >
        {!isMuted && audioRunning ? (
          <Volume2 className="h-[18px] w-[18px] text-[#E38A4B] sm:h-5 sm:w-5" strokeWidth={2.3} />
        ) : (
          <VolumeX className="h-[18px] w-[18px] text-[#0A0A0A]/70 sm:h-5 sm:w-5" strokeWidth={2.3} />
        )}
      </button>

      <div className="alsadara-loader-content relative flex flex-col items-center text-center">
        {/* Crisp Transparent Logo Directly Over Heavy Frosted Glass */}
        <div className="mb-1 flex items-center justify-center sm:mb-2">
          {!logoError ? (
            <img
              src="/assets/aistudio/image_38b58fb5.png"
              alt="المنطلق الأول لتأجير السيارات — Al-Montalaq First"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-[112px] w-auto origin-center translate-x-[2%] translate-y-[2.7%] scale-[1.16] object-contain select-none sm:h-[132px]"
            />
          ) : (
            <span className="text-2xl font-extrabold tracking-tight text-[#0A0A0A]">
              {isArabic ? 'المنطلق الأول' : 'Al-Montalaq First'}
            </span>
          )}
        </div>

        {/* Next-Gen Frameless Supercar Digital Cockpit HUD */}
        <div
          className="relative flex w-[300px] flex-col items-center sm:w-[356px]"
          style={{
            transform: `translate3d(${shakeX}px, ${shakeY}px, 0)`,
          }}
        >
          {/* Ambient warm copper bloom that flares on rev-limiter hits */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 h-[160px] w-[260px] rounded-full transition-opacity duration-75"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(227, 138, 75, 0.34) 0%, rgba(255, 118, 36, 0.14) 48%, rgba(227, 138, 75, 0) 76%)',
              filter: 'blur(20px)',
              opacity: revFlash ? 1 : 0.32 + clampedGauge * 0.45,
            }}
          />

          {/* Top Sequential Shift-Light LED Strip */}
          <div className="mb-1 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: SHIFT_LED_COUNT }).map((_, idx) => {
              const threshold = 0.64 + idx * 0.05;
              const isLit = revFlash || clampedGauge >= threshold;
              const isRed = idx >= 4;
              return (
                <span
                  key={idx}
                  className="block h-[4.5px] w-[18px] rounded-full transition-all duration-75 sm:w-[22px]"
                  style={{
                    backgroundColor: isLit
                      ? isRed
                        ? revFlash
                          ? '#FF5D1A'
                          : '#E36A28'
                        : '#E38A4B'
                      : 'rgba(10, 10, 10, 0.12)',
                    boxShadow: isLit
                      ? isRed
                        ? '0 0 12px rgba(255, 93, 26, 0.9)'
                        : '0 0 8px rgba(227, 138, 75, 0.75)'
                      : 'none',
                  }}
                />
              );
            })}
          </div>

          {/* Wide 210° Digital Segmented Tachometer SVG */}
          <svg
            viewBox="0 0 340 218"
            className="h-auto w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hudSweepGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0A0A0A" />
                <stop offset="48%" stopColor="#E38A4B" />
                <stop offset="82%" stopColor="#FF7A26" />
                <stop offset="100%" stopColor="#FFD39E" />
              </linearGradient>
              <filter id="hudLaserGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Hairline outer background track */}
            <path
              d={`M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${OUTER_R} ${OUTER_R} 0 1 1 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`}
              stroke="rgba(10, 10, 10, 0.11)"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Continuous 60fps glowing outer sweep ribbon */}
            <path
              d={`M ${arcStart.x.toFixed(2)} ${arcStart.y.toFixed(2)} A ${OUTER_R} ${OUTER_R} 0 1 1 ${arcEnd.x.toFixed(2)} ${arcEnd.y.toFixed(2)}`}
              stroke="url(#hudSweepGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={OUTER_ARC_LENGTH}
              strokeDashoffset={outerDashOffset}
              filter="url(#hudLaserGlow)"
            />

            {/* 28 Tapered Angled RPM Power Segments */}
            {Array.from({ length: SEGMENT_COUNT }).map((_, i) => {
              const frac = i / (SEGMENT_COUNT - 1);
              const angle = START_DEG + frac * SWEEP_DEG;
              const segHeight = 14 + frac * 11; // Tapered supercar power curve
              const rOuter = 124;
              const rInner = rOuter - segHeight;

              // Smooth partial intensity on the leading edge segment
              const activeLevel = Math.max(0, Math.min(1, clampedGauge * SEGMENT_COUNT - i));
              const isRedZone = frac >= 0.78;
              const isCopperZone = frac >= 0.45 && frac < 0.78;

              let color = '#141414';
              if (isRedZone) color = revFlash ? '#FF4E14' : '#E35E1E';
              else if (isCopperZone) color = '#E38A4B';

              const inactiveColor = isRedZone ? 'rgba(227, 94, 30, 0.2)' : 'rgba(10, 10, 10, 0.11)';

              return (
                <g key={i} transform={`rotate(${angle} ${CX} ${CY})`}>
                  {/* Base inactive slot */}
                  <line
                    x1={CX}
                    y1={CY - rOuter}
                    x2={CX}
                    y2={CY - rInner}
                    stroke={inactiveColor}
                    strokeWidth="6.2"
                    strokeLinecap="round"
                  />
                  {/* Smoothly illuminated active segment */}
                  {activeLevel > 0.01 && (
                    <line
                      x1={CX}
                      y1={CY - rOuter}
                      x2={CX}
                      y2={CY - rInner}
                      stroke={color}
                      strokeOpacity={activeLevel}
                      strokeWidth="6.2"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })}

            {/* Razor-sharp inner horizon arc */}
            <path
              d="M 88 184 A 84 84 0 0 1 252 184"
              stroke="rgba(10, 10, 10, 0.08)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            {/* Glowing leading laser pointer dot riding the outer arch */}
            <g filter="url(#hudLaserGlow)">
              <circle
                cx={leadPt.x}
                cy={leadPt.y}
                r={isRevving ? 6.5 : 5.5}
                fill={revFlash ? '#FF5D1A' : '#E38A4B'}
              />
              <circle cx={leadPt.x} cy={leadPt.y} r="2.4" fill="#FFFFFF" />
            </g>
          </svg>

          {/* Floating High-Contrast Digital Telemetry Centered Inside the Arch */}
          <div
            dir="ltr"
            className="pointer-events-none absolute top-[78px] left-1/2 flex -translate-x-1/2 flex-col items-center sm:top-[92px]"
          >
            <div className="flex items-baseline gap-1.5">
              <span
                className="text-[48px] font-black leading-none tabular-nums tracking-tight sm:text-[58px]"
                style={{
                  color: revFlash ? '#C84B14' : '#0A0A0A',
                  transition: 'color 90ms ease',
                }}
              >
                {String(speed).padStart(3, '0')}
              </span>
            </div>
            <span className="mt-1 text-[10.5px] font-extrabold uppercase tracking-[0.26em] text-[#0A0A0A]/50">
              KM/H
            </span>

            {/* Secondary digital telemetry row: RPM | Load % */}
            <div className="mt-2.5 flex items-center gap-3 text-[11px] font-extrabold tabular-nums">
              <span
                className="tracking-wide"
                style={{ color: clampedGauge >= 0.85 ? '#D85118' : '#C86A2B' }}
              >
                {rpm}K RPM
              </span>
              <span className="h-3 w-px bg-[#0A0A0A]/20" aria-hidden="true" />
              <span className="rounded-full bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] text-[#F5C396]">
                {percent}%
              </span>
            </div>
          </div>

          {/* Sleek Baseline Progress Hairline */}
          <div className="mt-1 h-[3px] w-[220px] overflow-hidden rounded-full bg-[#0A0A0A]/12 sm:w-[260px]">
            <div
              className={`h-full w-full rounded-full ${isArabic ? 'origin-right' : 'origin-left'}`}
              style={{
                background: 'linear-gradient(90deg, #0A0A0A 0%, #E38A4B 60%, #FFD09A 100%)',
                transform: `scaleX(${Math.max(0.03, clampedProgress)})`,
              }}
            />
          </div>
        </div>

        {/* Clean Heading Text */}
        <p className="mt-5 flex items-center justify-center text-[19px] font-extrabold tracking-tight text-[#0A0A0A] sm:text-[21px]">
          <span>{isArabic ? 'يرجى الانتظار' : 'Please wait'}</span>
          <span className="alsadara-loader-dots inline-flex w-6 justify-start ps-1 text-[#C86A2B]" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>
      </div>
    </div>
  );
}

export default LoadingScreen;
