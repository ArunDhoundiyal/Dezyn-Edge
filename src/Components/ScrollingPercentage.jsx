'use client';
import { useEffect, useState } from "react";
import {
    ScrollingPercentageContainer
} from './GlobalStyled';
const ScrollTracker = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight;
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const percent = (scrollTop / (totalHeight - viewportHeight)) * 100;
      setScrollPercent(percent);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); 
  return (
    <>
    <ScrollingPercentageContainer $scrolling={Number(scrollPercent.toFixed(2))}/>
    </>

  )
};

export default ScrollTracker;
