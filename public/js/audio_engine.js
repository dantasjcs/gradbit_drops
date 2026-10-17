/**
 * Web Audio Engine Procedural para Cursos Interativos (Estilo Brilliant).
 * Sons sintetizados em tempo real via Web Audio API.
 * Zero arquivos de audio externos, zero latencia, funciona 100% offline.
 * Suporta controle fino de volume mestre e persistência em localStorage.
 */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;

    // Recupera volume salvo (0.0 a 1.0) - padrao 0.8
    let savedVolume = 0.8;
    try {
      const stored = localStorage.getItem('gradbit_volume');
      if (stored !== null) {
        const parsed = parseFloat(stored);
        if (!isNaN(parsed)) savedVolume = Math.max(0, Math.min(1, parsed));
      }
    } catch (e) {}

    this.volume = savedVolume;
    this.isMuted = this.volume <= 0.001;
  }

  // Inicializa o AudioContext sob interacao do usuario (requisito dos navegadores modernos)
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  getDestination() {
    return this.masterGain || (this.ctx ? this.ctx.destination : null);
  }

  getVolume() {
    return this.volume;
  }

  setVolume(newVal) {
    const clamped = Math.max(0, Math.min(1, parseFloat(newVal) || 0));
    this.volume = clamped;
    this.isMuted = this.volume <= 0.001;
    try {
      localStorage.setItem('gradbit_volume', String(this.volume));
    } catch (e) {}

    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  /**
   * Clique suave e tátil para interações em SVGs, fatiamentos, toggles e cards.
   * Tom senoidal curto (800Hz -> 400Hz em 25ms com decaimento exponencial).
   */
  playClick() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.025);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.028);
    } catch (e) {
      console.warn('Audio click error:', e);
    }
  }

  /**
   * Som de acerto maiêutico (Estilo Brilliant).
   * Arpejo suave ascendente de 3 notas em acorde maior (F5 -> A5 -> C6).
   */
  playCorrect() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [698.46, 880.00, 1046.50]; // F5, A5, C6 (Acorde F maior luminoso)

      notes.forEach((freq, index) => {
        const noteTime = now + (index * 0.07);
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle'; // Timbre quente e orgânico
        osc.frequency.setValueAtTime(freq, noteTime);

        gain.gain.setValueAtTime(0.18, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.28);

        osc.connect(gain);
        gain.connect(this.getDestination());

        osc.start(noteTime);
        osc.stop(noteTime + 0.3);
      });
    } catch (e) {
      console.warn('Audio correct error:', e);
    }
  }

  /**
   * Som de erro socrático.
   * Dois tons suaves descendentes (Eb4 -> C4), instigantes e nunca punitivos.
   */
  playError() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [311.13, 261.63]; // Eb4 -> C4

      notes.forEach((freq, index) => {
        const noteTime = now + (index * 0.1);
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteTime);

        gain.gain.setValueAtTime(0.15, noteTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.22);

        osc.connect(gain);
        gain.connect(this.getDestination());

        osc.start(noteTime);
        osc.stop(noteTime + 0.25);
      });
    } catch (e) {
      console.warn('Audio error error:', e);
    }
  }

  /**
   * Som de toque / agarrar (pointerdown em controles da simulação).
   */
  playGrab() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.02);

      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.022);
    } catch (e) {}
  }

  /**
   * Som de soltar / desacoplamento (pointerup).
   */
  playRelease() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.025);

      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.028);
    } catch (e) {}
  }

  /**
   * Som de acoplamento magnético (snap aos pontos de equilíbrio/quartos).
   * Feedback mecânico tátil satisfatório estilo Brilliant.
   */
  playSnap() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [0, 0.02].forEach((delay, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        const freq = idx === 0 ? 640 : 880;
        osc.frequency.setValueAtTime(freq, now + delay);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.7, now + delay + 0.02);

        gain.gain.setValueAtTime(0.135, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.02);

        osc.connect(gain);
        gain.connect(this.getDestination());

        osc.start(now + delay);
        osc.stop(now + delay + 0.025);
      });
    } catch (e) {}
  }

  /**
   * Clique discreto ao arrastar o slider a cada step ou distância percorrida.
   */
  playStepTick() {
    if (this.isMuted || this.volume <= 0.001) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1100, now);
      osc.frequency.exponentialRampToValueAtTime(600, now + 0.012);

      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.012);

      osc.connect(gain);
      gain.connect(this.getDestination());

      osc.start(now);
      osc.stop(now + 0.014);
    } catch (e) {}
  }
}

// Instancia global compartilhada
window.audioEngine = new AudioEngine();
