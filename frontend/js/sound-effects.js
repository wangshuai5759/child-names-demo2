/**
 * 音效管理器 - 为应用添加有趣的音效
 */
class SoundManager {
    constructor() {
        // 使用 Web Audio API 创建音效
        this.audioContext = null;
        this.enabled = true;
        this.initAudioContext();
    }

    initAudioContext() {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.warn('Web Audio API not supported');
            this.enabled = false;
        }
    }

    // 创建简单的音效
    playTone(frequency, duration, type = 'sine') {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    // 播放成功音效
    playSuccess() {
        if (!this.enabled) return;
        // 上行的音符
        setTimeout(() => this.playTone(523, 0.1), 0);    // C
        setTimeout(() => this.playTone(659, 0.1), 100);  // E
        setTimeout(() => this.playTone(784, 0.2), 200);  // G
    }

    // 播放错误音效
    playError() {
        if (!this.enabled) return;
        // 下行的音符
        setTimeout(() => this.playTone(400, 0.2, 'sawtooth'), 0);
        setTimeout(() => this.playTone(300, 0.3, 'sawtooth'), 150);
    }

    // 播放点击音效
    playClick() {
        if (!this.enabled) return;
        this.playTone(600, 0.05);
    }

    // 播放输入音效
    playInput() {
        if (!this.enabled) return;
        this.playTone(800, 0.02);
    }

    // 播放加载音效（循环）
    playLoadingBeep() {
        if (!this.enabled) return;
        this.playTone(440, 0.1);
        setTimeout(() => this.playTone(440, 0.1), 200);
    }

    // 切换音效开关
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    // 激活音频上下文（需要用户交互）
    resumeAudioContext() {
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }
}

// 创建音效管理器实例
const soundManager = new SoundManager();