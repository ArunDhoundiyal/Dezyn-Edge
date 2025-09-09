'use client'
import { useEffect, useState } from 'react';
import {homeBannerImage} from './Data';
import {ImageSliderContainer, HeroSectionImage} from './GlobalStyled';
const HeroSectionScrollimg = () => {
    const [imageIndex, setImageIndex] = useState(0);
    useEffect(()=>{
        const timeInterval = setInterval(()=>{
            setImageIndex((preImg)=>preImg === (homeBannerImage.length - 1) ? 0 : preImg + 1)
        },5000);
        return () => clearInterval(timeInterval);
    },[])
    return(
        <ImageSliderContainer>
            { 
            homeBannerImage.map((currentElement, index) =>(
            <HeroSectionImage 
            key={index} 
            $isactive = {imageIndex === index} 
            height={300} 
            width={300} 
            alt={`hero-section-carausal-image-${imageIndex}`} 
            src={currentElement} 
            unoptimized
            />
           )) 
           }
        </ImageSliderContainer>
    )
}


export default HeroSectionScrollimg