let confettiCount = 1;

export function confettiSpecialEvent() {
    import('canvas-confetti').then((confettiLib) => {
        confetti = confettiLib.default;
        confettiLoaded = true;

        let delay = 250
        setTimeout(() => {
            waitForWindowFocus().then(() => {
                let repeat = setInterval(() => {
                    fireConfetti();
                }, delay)
                setTimeout(() => {
                    clearInterval(repeat)
                }, confettiCount * delay)
                confettiCount = confettiCount < 3 ? confettiCount + 1 : 3
            });
        }, 1000)
    });
}

function waitForWindowFocus() {
    // Resolve immediately if the window is already focused
    if (document.hasFocus()) {
        return Promise.resolve();
    }

    return new Promise((resolve) => {
        window.addEventListener('focus', resolve, { once: true });
    });
}

let confetti: typeof import('canvas-confetti');
let confettiLoaded = false

function fireConfetti(): void {
    // Only fire confetti if the library is loaded
    if (!confettiLoaded) {
        console.warn('Confetti library not loaded');
        return;
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
    });

    fire(0.2, {
        spread: 60,
    });

    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2,
    });

    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
}

function fire(particleRatio: number, opts: any): void {
    // Only fire if confetti library is available
    if (!confettiLoaded) {
        return;
    }

    // Reduce particle count on mobile for better performance
    const isMobile = window.innerWidth <= 768;
    const baseCount = isMobile ? 50 : 100;

    confetti(
        Object.assign({}, {}, opts, {
            particleCount: Math.floor(baseCount * particleRatio),
        })
    );
}

