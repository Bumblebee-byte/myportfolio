import React, { useRef, useEffect, useState } from 'react';
import { useTransform, useScroll } from 'framer-motion';

const ScrollAnimation = () => {
    const canvasRef = useRef(null);
    const targetRef = useRef(null);
    const [images, setImages] = useState([]);
    const [frameCount] = useState(148); // Total frames for the animation

    const currentFrame = (index) =>
        `https://www.apple.com/105/media/us/airpods-pro/2019/1299e2f5_9206_4470_b28e_08307a42f19b/anim/sequence/large/airpods-pro-blast/${(index + 1).toString().padStart(4, '0')}.jpg`;

    useEffect(() => {
        const preloadImages = () => {
            const loadedImages = [];
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                img.src = currentFrame(i - 1);
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };
        preloadImages();
    }, [frameCount]);

    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end'],
    });

    const imageIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    useEffect(() => {
        const context = canvasRef.current.getContext('2d');
        let animationFrameId;

        const render = () => {
            const index = Math.floor(imageIndex.get());
            const img = images[index];

            // This is the crucial fix:
            // Only draw the image if it exists and is complete (not broken).
            if (img && img.complete && img.naturalHeight !== 0) {
                context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                context.drawImage(img, 0, 0);
            }
            animationFrameId = requestAnimationFrame(render);
        };

        // Start the render loop once images start loading
        animationFrameId = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [images, imageIndex]);

    return (
        <div ref={targetRef} id="home">
            <div className="scroll-animation-container">
                <canvas ref={canvasRef} width={1920} height={1080} />
            </div>
        </div>
    );
};

export default ScrollAnimation;
