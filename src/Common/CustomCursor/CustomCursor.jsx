import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });
    const location = useLocation(); // Re-bind listeners when route changes

    useEffect(() => {
        const dot = dotRef.current;
        const ring = ringRef.current;

        const onMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };

            // 1. Immediate Dot Movement
            if (dot) {
                dot.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
            }

            // 2. 3D Drone Tilt (Look for the element in the DOM)
            const drone = document.querySelector('.animate-drone');
            if (drone) {
                const xVal = (window.innerWidth / 2 - e.clientX) / 30;
                const yVal = (window.innerHeight / 2 - e.clientY) / 30;
                drone.style.transform = `translate(${xVal}px, ${yVal}px) rotateY(${-xVal}deg) rotateX(${yVal}deg)`;
            }
        };

        // 3. Smooth Lerp Loop
        let rafId;
        const render = () => {
            ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
            ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;

            if (ring) {
                ring.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
            }
            rafId = requestAnimationFrame(render);
        };

        // 4. Interaction listeners
        const handleMouseEnter = () => {
            if (ring) {
                ring.style.width = '60px';
                ring.style.height = '60px';
                ring.style.borderColor = '#3b82f6';
                ring.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
            }
        };

        const handleMouseLeave = () => {
            if (ring) {
                ring.style.width = '40px';
                ring.style.height = '40px';
                ring.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                ring.style.backgroundColor = 'transparent';
            }
        };

        // Attach listeners
        window.addEventListener('mousemove', onMouseMove);
        rafId = requestAnimationFrame(render);

        // Dynamic listener for buttons/links
        const refreshTargets = () => {
            const targets = document.querySelectorAll('button, a, .group');
            targets.forEach(target => {
                target.addEventListener('mouseenter', handleMouseEnter);
                target.addEventListener('mouseleave', handleMouseLeave);
            });
        };

        refreshTargets();

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, [location]); // Re-run when navigation happens to find new buttons

    return (
        <>
            <div
                ref={ringRef}
                className="fixed top-0 left-0 w-10 h-10 border border-blue-500/40 rounded-full pointer-events-none z-[100] transition-[width,height,background-color,border-color] duration-150 ease-out hidden md:block"
            />
            <div
                ref={dotRef}
                className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference hidden md:block"
            />
        </>
    );
};

export default CustomCursor;