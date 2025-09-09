'use client'
import { useEffect, useState, useRef } from 'react';
import { CursorDot, CursorOutline, CursorOurterOutline } from './GlobalStyled';
const CustomCursor = () => {
    const animateOutlineRef = useRef(null);
    const animateOuterOutlineRef = useRef(null);
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);
    useEffect(() => {
        const mouseMove = (event) => {
            const positionX = event.clientX;
            const positionY = event.clientY;
            setX(positionX);
            setY(positionY);
            if (animateOutlineRef.current) {
                animateOutlineRef.current.animate(
                    {
                        left: `${positionX}px`,
                        top: `${positionY}px`
                    }, {
                    duration: 500, fill: 'forwards'
                }
                );
            }
            if (animateOuterOutlineRef.current) {
                animateOuterOutlineRef.current.animate(
                    {
                        left: `${positionX}px`,
                        top: `${positionY}px`
                    }, {
                    duration: 1000, fill: 'forwards'
                }
                );
            }
        }
        window.addEventListener('mousemove', mouseMove);
        return () => window.removeEventListener('mousemove', mouseMove);
    }, []);
    return (
        <>
            <CursorDot position={{ x, y }} />
            <CursorOutline ref={animateOutlineRef} position={{ x, y }} />
            <CursorOurterOutline ref={animateOuterOutlineRef} position={{ x, y }} />
        </>
    )
}

export default CustomCursor