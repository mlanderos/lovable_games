// Simple sound utility using Web Audio API
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

export const playClappingSound = () => {
    if (!audioContext) return;

    // Create a clapping sound by combining multiple short bursts of noise
    // Extended to 3 seconds with more claps
    const claps = 15; // More claps over 3 seconds
    const clapInterval = 0.2; // 200ms between claps

    for (let i = 0; i < claps; i++) {
        setTimeout(() => {
            // Create noise buffer for clap sound
            const bufferSize = audioContext.sampleRate * 0.05; // 50ms clap
            const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
            const data = buffer.getChannelData(0);

            // Fill with noise
            for (let j = 0; j < bufferSize; j++) {
                data[j] = Math.random() * 2 - 1;
            }

            // Create nodes
            const source = audioContext.createBufferSource();
            const gainNode = audioContext.createGain();
            const filter = audioContext.createBiquadFilter();

            // Configure filter for clap-like sound
            filter.type = 'bandpass';
            filter.frequency.value = 1000;
            filter.Q.value = 1;

            // Set up gain envelope for sharp attack and quick decay
            const now = audioContext.currentTime;
            gainNode.gain.setValueAtTime(0.3, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

            // Connect nodes
            source.buffer = buffer;
            source.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Play
            source.start(now);
            source.stop(now + 0.05);
        }, i * clapInterval * 1000);
    }
};

export const playSuccessSound = () => {
    if (!audioContext) return;

    // Play a cheerful ascending tone
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5

    notes.forEach((frequency, index) => {
        setTimeout(() => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;

            const now = audioContext.currentTime;
            gainNode.gain.setValueAtTime(0.2, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.start(now);
            oscillator.stop(now + 0.3);
        }, index * 100);
    });
};

export const playErrorSound = () => {
    if (!audioContext) return;

    // Play a gentle descending tone
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';

    const now = audioContext.currentTime;
    oscillator.frequency.setValueAtTime(400, now);
    oscillator.frequency.exponentialRampToValueAtTime(200, now + 0.2);

    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.2);
};
