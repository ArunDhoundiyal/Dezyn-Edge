'use client';
import { useEffect, useState, useRef } from 'react';
import {
    DisplayProjectSlugCarausalContentCardContainer,
    DisplayProjectImageSlugCarausalParentContainer,
    DisplayProjectImageSlugCarausal,
    DisplayProjectImageSlugItem,
    DisplayProjectSlugImage,
    DispalyProjectSlugCarausalContentCardContainer,
    DisplayProjectSlugCarausalContentHeading,
    DisplayProjectSlugCarausalContentDescription
} from '@/Components/GlobalStyled';

const ProjectSlugCarausalDisplay = ({ name, description, data }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const carausalRef = useRef(null);
    useEffect(() => {
        let intervalId;
        const scrollRef = carausalRef.current;
        const scroll = () => {
            setCurrentIndex((preInterval) =>
                preInterval === data.length - 1 ? 0 : preInterval + 1
            );
        }
        const startAutoScroller = () => {
            intervalId = setInterval(scroll, 5000);
        }
        const stopCarausal = () => clearInterval(intervalId);
        scroll();
        startAutoScroller();
        scrollRef.addEventListener('mouseenter', stopCarausal);
        scrollRef.addEventListener('mouseleave', startAutoScroller);
        return () => {
            scrollRef.removeEventListener('mouseenter', stopCarausal);
            scrollRef.removeEventListener('mouseleave', startAutoScroller);
            clearInterval(intervalId);
        };
    }, []);
    return (
        <DisplayProjectSlugCarausalContentCardContainer>
            <DisplayProjectImageSlugCarausalParentContainer>
                <DisplayProjectImageSlugCarausal ref={carausalRef} style={
                    {
                        transform: `translateY(-${currentIndex * 500}px)`,
                        transition: 'transform 0.8s ease-in-out'
                    }
                }>
                    {
                        data.map((currentElement, index) => (
                            <DisplayProjectImageSlugItem key={index}>
                                <DisplayProjectSlugImage src={currentElement} alt={`img-${index}`} />
                            </DisplayProjectImageSlugItem>
                        ))
                    }
                </DisplayProjectImageSlugCarausal>
            </DisplayProjectImageSlugCarausalParentContainer>
            <DispalyProjectSlugCarausalContentCardContainer>
                <DisplayProjectSlugCarausalContentHeading>{name}</DisplayProjectSlugCarausalContentHeading>
                <DisplayProjectSlugCarausalContentDescription>{description}</DisplayProjectSlugCarausalContentDescription>
            </DispalyProjectSlugCarausalContentCardContainer>
        </DisplayProjectSlugCarausalContentCardContainer>

    )
}

export default ProjectSlugCarausalDisplay;