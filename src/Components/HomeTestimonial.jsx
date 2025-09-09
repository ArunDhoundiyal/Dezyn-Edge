'use client';
import Image from 'next/image';
import { MdStarRate } from "react-icons/md";
import { MdStarPurple500 } from "react-icons/md";
import { IoStarHalfSharp } from "react-icons/io5";
import { useEffect, useRef } from 'react';
import { HiArrowLongRight, HiArrowLongLeft } from 'react-icons/hi2';
import { testimonialData } from './Data';
import {
  HomeTestimonialParentCarouselContainer,
  HomeTestimonialCarouselContainer,
  HomeTestimonialSlider,
  HomeTestimonialCard,
  HomeTestimonialButtonContainer,
  HomeTestimonialCarausalLeftArrowButton,
  HomeTestimonialCarausalRightArrowButton, 
  HomeTestimonialMessage, 
  HomeTestimonialNameDesignationContainer, 
  HomeTestimonialUserName, 
  HomeTestimonialUserDesignation, 
  HomeTestimonialStarRatingContainer, 
  StarContainer, 
  StartRatingNumberContainer 
} from './GlobalStyled';

const HomeTestimonial = () => {
  const scrollRef = useRef(null);
const scrollCarausal = (direction) => {
  const { current } = scrollRef;
  const cardWidth = current?.offsetWidth || 500;
  if (direction === 'left') {
    current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
  } else {
    current.scrollBy({ left: cardWidth, behavior: 'smooth' });
  }
};

  useEffect(() => {
    let intervalId;
    const slider = scrollRef.current;
    const scroll = () => scrollCarausal('right');
    const startAutoScroller = () => {
      intervalId = setInterval(scroll, 10000);
    }
    const stopAutoScroller = () => clearInterval(intervalId);
    if (slider){
    slider.addEventListener('mouseenter', stopAutoScroller);
    slider.addEventListener('mouseleave', startAutoScroller);
    startAutoScroller();
  }

    return () => {
      slider.removeEventListener();
      slider.removeEventListener('mouseleave', startAutoScroller);
      slider.removeEventListener('mouseenter', stopAutoScroller);
      clearInterval(intervalId);
    };
  }, []);

  return (  
    <HomeTestimonialParentCarouselContainer>
      <HomeTestimonialCarouselContainer>
        <HomeTestimonialSlider ref={scrollRef}>
          {testimonialData.map(({startRating, name, profession, testimonial }, index) => {
            let testimonialStarRating;
            if (startRating === 5){
              testimonialStarRating = (<StarContainer><MdStarRate/><MdStarRate/><MdStarRate/><MdStarRate/><MdStarRate/></StarContainer>);
            }
            if (startRating === 4.5){
              testimonialStarRating = (<StarContainer><MdStarRate/><MdStarRate/><MdStarRate/><MdStarRate/><IoStarHalfSharp/></StarContainer>);
            }
            if (startRating === 4){
              testimonialStarRating = (<StarContainer><MdStarRate/><MdStarRate/><MdStarRate/><MdStarRate/><MdStarPurple500/></StarContainer>);
            }
            return(
            <HomeTestimonialCard key={index}>
              <HomeTestimonialStarRatingContainer>
                {testimonialStarRating}
                <StartRatingNumberContainer>
                  {startRating} / 5
                </StartRatingNumberContainer>
              </HomeTestimonialStarRatingContainer>
              <HomeTestimonialMessage>{testimonial}</HomeTestimonialMessage>
              <HomeTestimonialNameDesignationContainer>               
                <HomeTestimonialUserName>{name}</HomeTestimonialUserName>
                <HomeTestimonialUserDesignation>{profession}</HomeTestimonialUserDesignation>
                <Image 
                src={'https://res.cloudinary.com/dflmaiwxo/image/upload/v1753171084/quotation-mark_1_usvy6e.webp'} 
                alt='star'
                height={30} 
                width={30} 
                style={{alignSelf:'flex-end', transform:'rotate(200deg)'}}
                />               
              </HomeTestimonialNameDesignationContainer>
            </HomeTestimonialCard>
          )})}
        </HomeTestimonialSlider>
      </HomeTestimonialCarouselContainer>
      <HomeTestimonialButtonContainer>
        <HomeTestimonialCarausalLeftArrowButton
          onClick={() => scrollCarausal('left')}
          aria-label="Scroll Left"
        >
          <HiArrowLongLeft />
        </HomeTestimonialCarausalLeftArrowButton>

        <HomeTestimonialCarausalRightArrowButton
          onClick={() => scrollCarausal('right')}
          aria-label="Scroll Right"
        >
          <HiArrowLongRight />
        </HomeTestimonialCarausalRightArrowButton>
      </HomeTestimonialButtonContainer>
    </HomeTestimonialParentCarouselContainer>
  );
};

export default HomeTestimonial;
