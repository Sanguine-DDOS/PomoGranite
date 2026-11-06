import { AlarmSoundType, AmbientSoundType } from '../types';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private ambientSource: AudioNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientLfo: OscillatorNode | null = null;
  private ambientInterval: number | null = null;

  private getAudioContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play Alarm when session or break completes
  public playAlarm(type: AlarmSoundType = 'marimba', volume: number = 70): void {
    if (volume <= 0) return;
    try {
      const ctx = this.getAudioContext();
      const masterGain = ctx.createGain();
      masterGain.gain.value = (volume / 100) * 0.4;
      masterGain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'marimba') {
        // Melodic 4-note ascending chord (E5, G#5, B5, E6)
        const notes = [659.25, 830.61, 987.77, 1318.51];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.12);

          gain.gain.setValueAtTime(0, now + idx * 0.12);
          gain.gain.linearRampToValueAtTime(0.6, now + idx * 0.12 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.8);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(now + idx * 0.12);
          osc.stop(now + idx * 0.12 + 0.9);
        });
      } else if (type === 'bell') {
        // Dual sine bell ding with rich overtone
        [880, 1760, 2640].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;

          const strength = 1 / (i + 1);
          gain.gain.setValueAtTime(0.5 * strength, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(now);
          osc.stop(now + 1.8);
        });
      } else if (type === 'soft-harp') {
        // Gentle warm sweep (C5, E5, G5, C6)
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;

          gain.gain.setValueAtTime(0, now + idx * 0.15);
          gain.gain.linearRampToValueAtTime(0.4, now + idx * 0.15 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.15 + 1.2);

          osc.connect(gain);
          gain.connect(masterGain);

          osc.start(now + idx * 0.15);
          osc.stop(now + idx * 0.15 + 1.3);
        });
      } else if (type === 'zen-gong') {
        // Low resonant meditation gong
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(216, now);
        osc.frequency.exponentialRampToValueAtTime(108, now + 3);

        gain.gain.setValueAtTime(0.7, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 3.2);
      }
    } catch (e) {
      console.warn('Audio playback not permitted or failed', e);
    }
  }

  // Play bouncy tactile click feedback
  public playBouncyClick(): void {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;
      osc.type = 'sine';
      // Pitch sweeps up slightly like a cartoon bubble
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.04);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignore click audio errors
    }
  }

  // Start continuous ambient noise
  public startAmbient(type: AmbientSoundType, volume: number = 40): void {
    this.stopAmbient();
    if (type === 'none' || volume <= 0) return;

    try {
      const ctx = this.getAudioContext();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime((volume / 100) * 0.25, ctx.currentTime);
      masterGain.connect(ctx.destination);
      this.ambientGain = masterGain;

      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      if (type === 'brown-noise' || type === 'waves') {
        // Brown noise generation
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5; // Gain compensation
        }
      } else {
        // White/Pink noise for rain
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
      }

      const whiteNoiseSource = ctx.createBufferSource();
      whiteNoiseSource.buffer = noiseBuffer;
      whiteNoiseSource.loop = true;

      if (type === 'rain') {
        // Rain filter: Lowpass + Bandpass to simulate soothing rainfall
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1100, ctx.currentTime);

        whiteNoiseSource.connect(filter);
        filter.connect(masterGain);
      } else if (type === 'waves') {
        // Ocean waves: Brown noise swept by slow LFO (low frequency oscillator)
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);

        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime); // ~8 sec wave cycle
        lfoGain.gain.setValueAtTime(220, ctx.currentTime);   // Modulate filter cutoff frequency by +/- 220Hz

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        whiteNoiseSource.connect(filter);
        filter.connect(masterGain);

        lfo.start();
        this.ambientLfo = lfo;
      } else if (type === 'brown-noise') {
        // Pure deep focus brown noise
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, ctx.currentTime);

        whiteNoiseSource.connect(filter);
        filter.connect(masterGain);
      } else if (type === 'drone') {
        // Binaural harmonic focus drone (C3 and G3 warm hum)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(130.81, ctx.currentTime); // C3
        osc2.frequency.setValueAtTime(196.0, ctx.currentTime);  // G3

        const droneGain = ctx.createGain();
        droneGain.gain.setValueAtTime(0.3, ctx.currentTime);

        osc1.connect(droneGain);
        osc2.connect(droneGain);
        droneGain.connect(masterGain);

        osc1.start();
        osc2.start();
        this.ambientSource = droneGain;
        return;
      }

      whiteNoiseSource.start();
      this.ambientSource = whiteNoiseSource;
    } catch (e) {
      console.warn('Could not start ambient noise', e);
    }
  }

  // Update volume in real-time
  public setAmbientVolume(volume: number): void {
    if (this.ambientGain && this.ctx) {
      const targetGain = (volume / 100) * 0.25;
      this.ambientGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.1);
    }
  }

  // Stop ambient audio
  public stopAmbient(): void {
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
    if (this.ambientLfo) {
      try {
        this.ambientLfo.stop();
        this.ambientLfo.disconnect();
      } catch {
        // ignored
      }
      this.ambientLfo = null;
    }
    if (this.ambientSource) {
      try {
        if ('stop' in this.ambientSource && typeof (this.ambientSource as AudioScheduledSourceNode).stop === 'function') {
          (this.ambientSource as AudioScheduledSourceNode).stop();
        }
        this.ambientSource.disconnect();
      } catch {
        // ignored
      }
      this.ambientSource = null;
    }
    if (this.ambientGain) {
      try {
        this.ambientGain.disconnect();
      } catch {
        // ignored
      }
      this.ambientGain = null;
    }
  }
}

export const soundEngine = new SoundEngine();

