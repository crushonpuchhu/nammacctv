
import React, { useRef, useEffect } from 'react';

const RipplesCanvas: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        const particles: Particle[] = [];
        const ripples: Ripple[] = [];
        const iconParticles: IconParticle[] = [];
        const colors = ['#1E90FF', '#FF7F50', '#00FF7F', '#FF4500'];
        
        const cameraPath = new Path2D('M1,6 L1,12 L8,12 L8,6 L1,6 Z M8,9 L12,7 L12,11 L8,9 Z');
        const chipPath = new Path2D('M2,2 H12 V12 H2 Z M4,2 V0 M7,2 V0 M10,2 V0 M4,12 V14 M7,12 V14 M10,12 V14 M2,4 H0 M2,7 H0 M2,10 H0 M12,4 H14 M12,7 H14 M12,10 H14');


        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            x: number; y: number; vx: number; vy: number; size: number;
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 1.5 + 0.5;
            }
            update() {
                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                ctx!.beginPath(); ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx!.fillStyle = 'rgba(255, 255, 255, 0.5)'; ctx!.fill();
            }
        }

        class IconParticle {
            x: number; y: number; vx: number; vy: number; size: number;
            path: Path2D; rotation: number; rotationSpeed: number; color: string;
            constructor(path: Path2D) {
                this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
                this.size = Math.random() * 1.5 + 1; this.path = path;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = (Math.random() - 0.5) * 0.01;
                this.color = `rgba(255, 255, 255, ${Math.random() * 0.3 + 0.3})`;
            }
            update() {
                this.x += this.vx; this.y += this.vy; this.rotation += this.rotationSpeed;
                if (this.x < -20 || this.x > canvas.width + 20) this.vx *= -1;
                if (this.y < -20 || this.y > canvas.height + 20) this.vy *= -1;
            }
            draw() {
                ctx!.save(); ctx!.translate(this.x, this.y); ctx!.rotate(this.rotation);
                ctx!.scale(this.size, this.size); ctx!.strokeStyle = this.color;
                ctx!.lineWidth = 0.5; ctx!.stroke(this.path); ctx!.restore();
            }
        }

        class Ripple {
            x: number; y: number; radius: number; maxRadius: number;
            color: string; speed: number; lineWidth: number;
            constructor() {
                this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
                this.radius = 0; this.maxRadius = Math.random() * 100 + 50;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.speed = Math.random() * 0.5 + 0.2; this.lineWidth = Math.random() * 2 + 1;
            }
            update() { this.radius += this.speed; }
            draw() {
                const alpha = 1 - this.radius / this.maxRadius;
                if (alpha <= 0) return;
                ctx!.beginPath(); ctx!.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx!.strokeStyle = `rgba(${this.hexToRgb(this.color)}, ${alpha})`;
                ctx!.lineWidth = this.lineWidth; ctx!.stroke();
            }
            hexToRgb(hex: string) {
                const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
                return `${r}, ${g}, ${b}`;
            }
        }

        const init = () => {
            for (let i = 0; i < 40; i++) particles.push(new Particle());
            for (let i = 0; i < 5; i++) iconParticles.push(new IconParticle(cameraPath));
            for (let i = 0; i < 5; i++) iconParticles.push(new IconParticle(chipPath));
        };

        const animate = () => {
            if (!ctx || !canvas) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            [...particles, ...iconParticles].forEach(p => { p.update(); p.draw(); });

            if (Math.random() < 0.03) ripples.push(new Ripple());
            
            for (let i = ripples.length - 1; i >= 0; i--) {
                const r = ripples[i];
                r.update(); r.draw();
                if (r.radius >= r.maxRadius) ripples.splice(i, 1);
            }
            
            animationFrameId = window.requestAnimationFrame(animate);
        };
        
        init();
        animate();

        return () => {
            window.cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return <canvas ref={canvasRef} className="w-full h-full" />;
};

export default RipplesCanvas;
