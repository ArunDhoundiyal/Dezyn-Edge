'use client';
import { useState, useRef, useEffect } from 'react';
import {
    OurValueableClientContainer,
    OurValueableClientForwardButton,
    OurValueableClientBackwardButton,
    OurValueableClientContainerWrapper,
    HomeOurValueableClientParentContainer,
    OurValueableClientHeading,
    HomeOurValueAbleCarausalContainer,
    HomeOurValueAbleCarausalListItem,
    HomeOurValueAbleCarausalImage
} from './GlobalStyled';
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { ourValueableClientImageData } from './Data';
const HomeOurValueAbleClients = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const listRef = useRef(null);
    const totalExtendedImage = [...ourValueableClientImageData, ...ourValueableClientImageData];
    const imgWidth = 300;
    const totalImages = ourValueableClientImageData.length;
    const scroll = (direction) => {
        let newIndex = currentIndex + ((direction === 'left') ? -1 : 1);
        // Left Direction Infinite Scroll
        if (newIndex < 0) {
            listRef.current.style.transform = `translateX(-${imgWidth * totalImages}px)`;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    listRef.current.style.transition = `transform 0.5s ease`;
                    setCurrentIndex(totalImages - 1);
                });
            });
            return
        }
        // Right Direction Infinite Scroll
        if (newIndex >= totalExtendedImage.length) {
            listRef.current.style.transform = `translateX(-${imgWidth * totalImages}px)`;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    listRef.current.style.transition = `transform 0.5s ease`;
                    setCurrentIndex(totalImages + 1);
                });
            });
            return
        }
        setCurrentIndex(newIndex);
    };
    useEffect(() => {
        let intervalId;
        const scrolling = listRef.current;
        const pauseAutoScrollingToLeft = () => clearInterval(intervalId);
        const startAutoScrollingToLeft = () => {
            intervalId = setInterval(() => {
                scroll('left')
            }, 3000);
        }
        if (scrolling) {
            scrolling.addEventListener('mouseenter', pauseAutoScrollingToLeft);
            scrolling.addEventListener('mouseleave', startAutoScrollingToLeft);
        }
        startAutoScrollingToLeft();
        return () => {
            if (scrolling){
            scrolling.removeEventListener('mouseenter', pauseAutoScrollingToLeft);
            scrolling.removeEventListener('mouseleave', startAutoScrollingToLeft);
            }
            clearInterval(intervalId);
        };
    }, [currentIndex]);

    useEffect(() => {
        if (listRef.current) {
            listRef.current.style.transform = `translateX(-${currentIndex * imgWidth}px)`;
        }
    }, [currentIndex]);

    return (
        <HomeOurValueableClientParentContainer>
            <OurValueableClientHeading>
                Our Valueable clients
            </OurValueableClientHeading>
            <OurValueableClientContainerWrapper>
                <OurValueableClientBackwardButton onClick={() => scroll('left')}>
                    <IoIosArrowBack />
                </OurValueableClientBackwardButton>
                <OurValueableClientContainer>
                    <HomeOurValueAbleCarausalContainer ref={listRef}>
                        {
                            totalExtendedImage.map((currentElement, index) => (
                                <HomeOurValueAbleCarausalListItem key={index}>
                                    <HomeOurValueAbleCarausalImage
                                        src={currentElement}
                                        alt={`our-valueable-client-image-${index}`}
                                    />
                                </HomeOurValueAbleCarausalListItem>
                            ))
                        }
                    </HomeOurValueAbleCarausalContainer>
                </OurValueableClientContainer>
                <OurValueableClientForwardButton onClick={() => scroll('right')}>
                    <IoIosArrowForward />
                </OurValueableClientForwardButton>
            </OurValueableClientContainerWrapper>
        </HomeOurValueableClientParentContainer>
    )
}

export default HomeOurValueAbleClients;