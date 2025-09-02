import React, { useRef, useEffect } from 'react';

const Intro = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        let particles = [];
        let animationFrameId;

        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        resizeCanvas();

        const text = "I build digital experiences that are intuitive, engaging, and impactful.";

        const getLines = (ctx, text, maxWidth) => {
            const words = text.split(" ");
            let lines = [];
            let currentLine = words[0];
            for (let i = 1; i < words.length; i++) {
                const word = words[i];
                const width = ctx.measureText(currentLine + " " + word).width;
                if (width < maxWidth) {
                    currentLine += " " + word;
                } else {
                    lines.push(currentLine);
                    currentLine = word;
                }
            }
            lines.push(currentLine);
            return lines;
        };

        const setupParticles = () => {
            ctx.fillStyle = 'white';
            const fontSize = Math.min(window.innerWidth * 0.045, 60);
            ctx.font = `bold ${fontSize}px Inter`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // FIX: Changed 'context' to 'ctx'
            const lines = getLines(ctx, text, canvas.width * 0.9);
            lines.forEach((line, i) => {
                const y = canvas.height / 2 + (i - (lines.length - 1) / 2) * (fontSize * 1.2);
                // FIX: Changed 'context' to 'ctx'
                ctx.fillText(line, canvas.width / 2, y);
            });

            // FIX: Changed 'context' to 'ctx'
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles = [];
            for (let y = 0; y < canvas.height; y += 4) {
                for (let x = 0; x < canvas.width; x += 4) {
                    const alpha = imageData.data[(y * canvas.width + x) * 4 + 3];
                    if (alpha > 128) {
                        particles.push({
                            homeX: x, homeY: y,
                            x: Math.random() * canvas.width, y: Math.random() * canvas.height,
                            vx: 0, vy: 0,
                            size: Math.random() * 2 + 1,
                            color: `hsl(0, 0%, ${50 + Math.random() * 50}%)`
                        });
                    }
                }
            }
        };
        setupParticles();

        let animationState = 'forming';
        let holdTimer = 0;

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                const ease = 0.04;
                const friction = 0.95;
                let targetX, targetY;

                if (animationState === 'forming') {
                    targetX = p.homeX;
                    targetY = p.homeY;
                } else if (animationState === 'exploding') {
                    const angle = Math.atan2(p.y - canvas.height / 2, p.x - canvas.width / 2);
                    const force = 1000;
                    targetX = p.x + Math.cos(angle) * force;
                    targetY = p.y + Math.sin(angle) * force;
                } else { // Holding
                    targetX = p.homeX;
                    targetY = p.homeY;
                }

                let ax = (targetX - p.x) * ease;
                let ay = (targetY - p.y) * ease;
                p.vx = (p.vx + ax) * friction;
                p.vy = (p.vy + ay) * friction;
                p.x += p.vx;
                p.y += p.vy;

                ctx.beginPath();
                ctx.fillStyle = p.color;
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            });

            // State transitions for the loop
            if (animationState === 'forming') {
                const formedCount = particles.filter(p => Math.abs(p.x - p.homeX) < 1 && Math.abs(p.y - p.homeY) < 1).length;
                if (formedCount / particles.length > 0.95) {
                    animationState = 'holding';
                    holdTimer = 0;
                }
            } else if (animationState === 'holding') {
                holdTimer++;
                if (holdTimer > 120) { // Hold for 2 seconds (60fps * 2)
                    animationState = 'exploding';
                }
            } else if (animationState === 'exploding') {
                const outOfBoundsCount = particles.filter(p => p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height).length;
                if (outOfBoundsCount / particles.length > 0.9) {
                    setupParticles(); // Reset particle positions
                    animationState = 'forming';
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();
        window.addEventListener('resize', () => {
            resizeCanvas();
            setupParticles();
        });

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', () => {
                resizeCanvas();
                setupParticles();
            });
        };
    }, []);

    return (
        <section className="intro-section">
            <div className="sun-background"></div>
            <canvas ref={canvasRef} />
        </section>
    );
};

export default Intro;
