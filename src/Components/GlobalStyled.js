'use client'
import Image from 'next/image';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";
import { TfiMenu } from "react-icons/tfi";
import { RxCross1 } from "react-icons/rx";
import { BsArrowRight } from "react-icons/bs";
import { BsBoxArrowUpRight } from "react-icons/bs";
import { GrServices } from "react-icons/gr";
import { CgArrowLongDownL } from "react-icons/cg";
import { BsArrowUpRight } from "react-icons/bs";
import { IoMdMail } from "react-icons/io";
import { FaArrowRightLong } from "react-icons/fa6";
export const OpenMenuIcon = styled(TfiMenu)``;
export const CloseMenuIcon = styled(RxCross1)``;

export const CallIcon = styled(IoMdCall)`
align-self:center;
font-size:25px;
margin-right:6px;
color: #c0bcbcff;
transition: color 0.25s ease-in-out;
`;

export const MailIcon = styled(IoMdMail)`
align-self:center;
font-size:25px;
margin-right:6px;
color: #c0bcbcff;
transition: color 0.25s ease-in-out;
`;

export const HrLine = styled.hr`
height:2px;
background-color: #555555;
border:none;
width:50%;
margin:20px auto;
`;

const scrollTopBottom = keyframes`
0%{
transform:translateY(0) scale(1);
color: #ffffff;
}
100%{
transform:translateY(20px) scale(1.2);  
color: #555555;
}
`;

export const IndicateLongBottomDownArrowIcon = styled(CgArrowLongDownL)`
color: #FFFFFF;
font-size:100px;
margin-top:40px;
animation-name:${scrollTopBottom};
animation-duration:0.75s;
animation-duration:infinte;
animation-timing-function:ease-in-out;
animation-iteration-count:infinite;
animation-direction:alternate;
`;


export const TopBanner = styled.div`
margin-top:80px;
height:calc(50vh - 80px);
background-size:cover;
color: #FFFFFF;
`;

// BannerButton
export const OurServiceIcon = styled(GrServices)`
font-size:50px;
`;
export const IndicationArrowIcon = styled(Image)`
position:absolute;
top:35%;
right:-75px;
height:100%;
width:100%;
`;
export const IndicationArrowIconContainer = styled.div`
position:relative;
width:fit-content;
`;

const scaleImage = keyframes`
0%{
transform:scale(1);
}
100%{
transform:scale(1.2);
}
`;

export const CardImageWrapper = styled.div`
  width: fit-content;  
  overflow: hidden;
  position:relative;
`;

const scrollLeft = keyframes`
0%{
transform:translateX(0%);
}
100%{
transform:translateX(-25%);
}
`;

const scrollSmooth = keyframes`
0%{
transform:translateX(0%);
}
100%{
transform:translateX(-50%);
}
`;

const scrollTopInfinite = keyframes`
0%{
transform:translateY(0%);
}
100%{
transform:translateY(-50%);
}
`;

const scrollBottomInfinite = keyframes`
0%{
transform:translateY(-50%);
}
100%{
transform:translateY(0%);
}
`;


export const NavigationLinkIcon = styled(BsBoxArrowUpRight)`;
font-size:25px;
`;
export const Arrow = styled(BsArrowRight)`
font-size:25px;
transition:transform 0.25s ease-in-out;
`;

export const NavigateArrow = styled(BsArrowRight)`
font-size:18px;
transition:transform 0.25s ease-in-out;
`;


export const GlobalStyles = createGlobalStyle`
*, *::before, *::after{
box-sizing:border-box;
margin:0;
padding:0;
}

html, body{
cursor:none;
user-select:none;
margin:0;
padding:0;
box-sizing:border-box;
background-color:rgb(0, 0, 0);
background-position:center;
background-repeat:no-repeat;
background-size:cover;
}
a{
text-decoration:none;
}
button{
cursor:none;
}
`;

// CustomCursor
export const CursorDot = styled.div`
width:8px;
height:8px;
background-color: #FFFFFF;
position:fixed;
top:${({ position }) => `${position.y}px`};
left:${({ position }) => `${position.x}px`};
transform:translate(-50%, -50%);
border-radius:50%;
z-index:1010;
pointer-events:none;
`;
export const CursorOutline = styled.div`
height:40px;
width:40px;
border: 2px solid #7d7c7cff;
position:fixed;
top:${({ position }) => `${position.y}px`};
left:${({ position }) => `${position.x}px`};
transform:translate(-50%, -50%);
border-radius:50%;
z-index:1010;
pointer-events:none;
`;
export const CursorOurterOutline = styled.div`
height:60px;
width:60px;
border: 2px solid #7d7c7cff;
position:fixed;
top:${({ position }) => `${position.y}px`};
left:${({ position }) => `${position.x}px`};
transform:translate(-50%, -50%);
border-radius:50%;
z-index:1010;
pointer-events:none;
`;

// Header Navbar

export const HeaderContainer = styled.header`
position:fixed;
font-family: var(--font-poppins);
top:0;
left:0;
right:0;
width:auto;
height:80px;
background-color: #000000;
z-index:1001;
color: #FFFFFF; 
display:flex;
justify-content:space-around;
align-items:center;
@media screen and (max-width:1000px){
justify-content:space-between;
}
`;
export const ContactUsButtonContainer = styled.div`
@media screen and (max-width:1000px){
display:none;
}
margin:0 50px;
position:relative;
height:40px; 
width:180px; 
z-index:0;
`;
export const ContactUsBackButton = styled.button`
@media screen and (max-width:1000px){
display:none;
}
position:absolute;
top:10px;
left:10px;
z-index:-1;
right:0;
height:100%;
width:100%;
border:solid 2px #FFFFFF;
background-color:transparent;
`;
export const ContactUsButton = styled.button`
@media screen and (max-width:1000px){
display:none;
}
position:absolute;
top:0;
left:0;
right:0;
height:100%;
width:100%;
z-index:1;
font-family: var(--font-roboto);
text-transform:uppercase;
background-color: #FFFFFF;

color: #000000;
border:none;
font-weight:900;
font-size:14px;
display:flex;
justify-content:center;
align-items:center;
gap:8px;
transition:background-color 0.25s ease-in-out;
&: hover{
background-color: #b9b8b8ff;
}
`;

export const ContactUsIcon = styled(IoMdCall)`
font-size:28px;
`;

export const NavItemContainer = styled.ul`
@media screen and (min-width:1001px){
text-transform:uppercase;
list-style-type:none;
display:flex;
height:100%;
gap:40px;
margin:0;
padding:0;
}
display:none;
`;


export const NavItemSpan = styled.span`
transition: transform 0.25s ease-in-out;
`;

export const NavItem = styled.li`
height:100%;
display:flex;
justify-content:center;
color: #a9a9a9;
transition:color 0.25s ease-in-out;
align-items:center;
cursor:none;
font-weight:600;    
font-size:14px;
&:hover{
color: #FFFFFF;
}
&:hover ${NavItemSpan}{
transform:rotate(-8deg);
}
`;

export const NavCloseOpenButton = styled.button`
color: #FFFFFF;
background-color:transparent;
border:none;
font-size:30px;
display:flex;
justify-content:center;
align-items:center;
@media screen and (min-width:1001px){
display:none;
}
margin:0 50px;
cursor:none;
`;

export const VerticalNavItemContainer = styled.ul`
@media screen and (min-width:1001px){
display:none;
}
 position: fixed;
 font-family: var(--font-roboto);
  top:80px; 
  left: 0;
  right: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color:rgba(0, 0, 0, 0.5);
  backdrop-filter:blur(10px);
  -webkit-backdrop-filter:blur(10px);
  color: white;
  border-bottom:solid 1px #555555;
  margin:0;
  padding:0;    
  font-weight:600;    
  font-size:15px;   
  text-transform:uppercase;
  transition: transform 1s ease-in-out;
  transform:${({ $isactive }) => $isactive ? 'translateY(0%)' : 'translateY(-100%)'};
`;

export const VerticalNavItem = styled.li`
@media screen and (min-width:1001px){
display:none;
}
width:100%;
display:flex;
justify-content:center;
align-items:center;
cursor:none;
height:50px;
padding:0 50px;
text-align:center;
transition: background-color 0.25s ease-in-out,color 0.25s ease-in-out, font-weight 0.25s ease-in-out;
&:hover{
background-color: #FFFFFF;
color: #000000;
font-weight:bold;
} 
`;

export const IconWrapper = styled.span`
margin:0 8px;
font-size:30px;
`;

export const NavigateIcon = styled(FaArrowRightLong)`
transition: transform 0.25s ease-in-out;
margin:8px;
font-size:20px;
`;

// Scrolling Percentage
export const ScrollingPercentageContainer = styled.div`
  position: fixed;
  top: 80px;
  right: 0;
  left: 0;
  height: 4px;
  width: ${({ $scrolling }) => `${$scrolling}%`};
  transition: width 0.2s linear;
  background-color: #ffffff;
  z-index: 1001;
`;
// Top Banner Style
export const BannerBgContainer = styled.div`
margin-top:80px;
background-size:cover;
display:flex;
justify-content:center;
flex-wrap:wrap;
align-items:center;
width:100%; 
padding:50px;
gap:50px;
`;

export const BannerDescription = styled.p`
font-family:var(--font-poppins);
color: lightgrey;
font-size:18px; 
text-transform:uppercase;
font-weight:500;
color: #FFFFFF;
`;

export const BannerContentCardContainer = styled.div`
  max-width: 900px;
  margin: 0 20px;
`;


export const BannerMainHeadingTwoContainer = styled.div`
position:relative;
width:fit-content;
`;

export const BannerMainHeadingTwo = styled.h4`
text-transform:uppercase;
color: #FFFFFF;
font-weight:600;
font-size:18px;
font-family:var(--font-poppins);
`;

const animateBackground = keyframes`
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 100% 50%;
  }
`;

export const BannerMainHeading = styled.h1`
  font-family: var(--font-anton), sans-serif;
  font-size: 70px;
  letter-spacing: 2px;
  color: transparent;
  text-transform: uppercase;
  position: relative;
  top: 0;
  left: 0;
  right: 0;
  height: 100%;
  width: 100%;
  background: repeating-linear-gradient(
    45deg,
    #bab5b5ff,
    #bab5b5ff 10%,
    #ffffff 10%,
    #ffffff 20%
  );
  background-clip: text;
  -webkit-background-clip: text;
  background-size: 200% auto;
  animation-name: ${animateBackground};
  animation-duration:10s;
  animation-timing-function: ease-in-out;
  animation-iteration-count:infinite;
  animation-direction:alternate-reverse;
`;

export const BannerContactUsButtonContainer = styled.div`
position: relative;
margin:12px 0;
height:40px;
width:250px;
 z-index: 0;
`;
export const BannerButton = styled.button`
  position: absolute;
  width: 100%;
  height: 100%;
  text-transform:uppercase;
  font-family:var(--font-roboto);
  font-weight:600;
  font-size:16px;
  display:flex;
  justify-content:center;
  align-items:center; 
  background-color: #FFFFFF;
  transition: background-color 0.25s ease-in-out;
  border:none;
  color: #000000;
  &:hover ${NavigateIcon}{
  transform: rotate(-40deg);
  }
  &:hover{
  background-color: #b9b8b8ff;
  }
`;

export const BackButton = styled.button`
  position: absolute;
  width: 100%;
  height: 100%;
  z-index:-1;
  left:10px;
  top:10px;
  background-color: transparent;
  border:solid 2px #FFFFFF;
`;

// Hero Section Image Carausal 
export const ImageSliderContainer = styled.div`
  position:relative;
height:300px;
width:300px;
overflow:hidden;
`;
export const HeroSectionImage = styled(Image)`
position:absolute;
top:0;
left:0; 
right:0;
height:100%;
width:100%;
opacity:${({ $isactive }) => $isactive ? '1' : '0'};
z-index:${({ $isactive }) => $isactive ? '1' : '0'};
transition:opacity 2s ease-in-out;
`;

export const HomeOurServices = styled.div`
width:100%;
background-color: transparent;
color: #ffffff;
padding:50px;
display:flex;
flex-direction:column;
`;

export const HomeCardMainHeading = styled.h1`
font-family:var(--font-poppins);
font-weight:700;
font-size:40px;
text-transform:uppercase;
`;



export const HomeOurServicesListItemContainer = styled.ul`
display:flex;
justify-content:center;
flex-wrap:wrap;
gap:30px;
width:100%;
margin-top:25px;
list-style-type:none;
`;

export const HomeOurServiceArrowIcon = styled(BsArrowUpRight)`
position:absolute;
top:10px;
right:10px;
font-size:50px;
color: #555555;
transition: color 0.25s ease-in-out;
`;

export const HomeOurServicesListItem = styled.li`
position:relative;
max-width:100%;
overflow:hidden;
width:300px;
height:auto;
gap:50px; 
flex-grow:1;
flex-shrink:1;
border:solid 2px #343434;
padding:30px;
font-family:var(--font-poppins);
background-color: #131212ff;
transition:border 0.25s ease-in-out, transform 0.25s ease-in-out;
&:hover{
border:solid 2px #ffffff;
transform:translateY(-10px);
}
&:hover ${HomeOurServiceArrowIcon}{
color: #FFFFFF;
}
&:hover ${CardImageWrapper}{
animation-name:${scaleImage};
animation-duration:1s;
animation-timing-function:ease-in-out;
animation-iteration-count:infinite;
animation-direction:alternate;
}
`;

export const HomeOurServicesLogoContainer = styled.div`
width:fit-content;
position:relative;

`
  ;

export const HomeOurServicesButton = styled.button`
text-transform:uppercase;
background-color: transparent;
color: #ffffff;
border:solid 2px #555555;
display:flex;
justify-content:center;
align-items:center;
font-size:16px;
font-weight:600;
height:45px;
width:200px;
font-family:var(--font-poppins);
transition:border 0.25s ease-in-out;
&:hover{
border: solid 2px #ffffff;
}
&:hover ${NavigateIcon}{
transform: rotate(-40deg);
}

`;

export const HomeOurServicesHeadingDescriptionContainer = styled.div`
display:flex;
flex-direction:column;
gap:8px;
margin:20px 0;
`;

export const HomeOurServicesHeading = styled.h1`
font-family:var(--font-poppins);
line-height:30px;
font-weight:600;
font-size:20px;
text-transform:uppercase;
`;

export const HomeOurServicesDescription = styled.p`
color: #FFFFFF;
font-size:14px;
font-family:var(--font-poppins);
font-weight:600;
text-transform:uppercase;
`;

// Home Page Infinite Scrolling 
export const HomeCarausalContainer = styled.div`
width:100%;
overflow:hidden;
margin:80px 0;
padding:20px 0;
display:flex;
border-top:solid 2px #FFFFFF;
border-bottom:solid 2px #FFFFFF;
border-style:solid;
background-color: #111111ff;
justify-content:center;
align-items:center;
mask-image: linear-gradient(to right, transparent 0, black 300px, black calc(100% - 300px), transparent 100%);
-webkit-mask-image: linear-gradient(to right, transparent 0, black 200px, black calc(100% - 200px), transparent 100%);
`
  ;

export const HomeCarausalItemContainer = styled.ul`
  display:flex;
  width:max-content;
  animation: ${scrollLeft} 120s linear infinite;
  list-style-type:none;
    &:hover{
    animation-play-state:paused;
  }`;

export const HomeCarausalImageListItem = styled.li`
  margin: 0 20px;
  cursor: none;
`;

// Our Services
export const OurServicesBackground = styled.div`
  background-color: transparent;
  color: #FFFFFF;
  border-width: 0;
  border-style: none;
  border-color: transparent;
  margin-top:80px;
`;

export const HeadingIconContainer = styled.div`
width:fit-content;
position:relative;
`;

export const HomeImage = styled(Image)`
position:absolute;
top:0;
left:-85px; 
height:80px;
transform:translateY(-25%);
width:80px;
`;

export const OurServicesCardContainer = styled.div`
padding:50px;
`;

export const Heading = styled.h1`
font-family: var(--font-roboto);
text-align:${({ $isactive }) => $isactive ? 'right' : 'left'};
font-size:25px;
`;

export const CardContainer = styled.ul`
display:flex;
flex-direction:row;
justify-content:space-evenly;
flex-wrap:wrap;
align-content:center;
gap:30px;
list-style-type:none;
margin-top:25px;
background-color: transparent;
`;

export const HoverCircleContainer = styled.div`
position:absolute;
z-index:0;
top:0;
right:0;
width: 1000%;
height: 1000%;
background-color:${({ $isactive }) => $isactive};
clip-path:circle(2% at top right);
transition: clip-path 2s ease-in-out;
`;

export const Card = styled.li`
position:relative;
max-width:100%;
overflow:hidden;
width:400px;
height:auto;
gap:50px;
flex-grow:1;
flex-shrink:1;
background-image:linear-gradient(to right, #000000, #171616ff);
border-radius:12px;
padding:25px;
display:flex;
flex-direction:column;
justify-content:space-between;
color: #FFFFFF;
border:2px solid ${({ $isactive }) => $isactive};
&:hover ${Arrow}{
transform:rotate(-50deg);
}
&:hover ${CardImageWrapper}{
  animation-name:${scaleImage};
  animation-duration:1s;
  animation-timing-function:ease-in-out;
  animation-iteration-count:infinite;
  animation-direction:alternate;
  }
  &:hover ${HoverCircleContainer}{
  clip-path:circle(100% at top right);
  }
`;

export const CartHeadingDescriptionContainer = styled.div`
display:flex;
flex-direction:column;
gap:8px;
max-width:400px;
width:100%;
background-color: transparent;
position:relative;
z-index:1
`;

export const CardHeadingContainer = styled.div`
width:fit-content;
display:flex;
align-items:center;
gap:8px;
`;

export const CardHeading = styled.h3`
font-family:var(--font-geist);
display:inline;
`;
export const CardDescription = styled.p`
font-family: var(--font-poppins);
color: #ffffff;
font-weight:400;
`;

// Home Testimonial
export const HomeTestimonialBgContainer = styled.div`
background-color: #111111ff;
color: #ffffff;
border-top:solid 2px #343434;
border-bottom:solid 2px #343434;
margin: 25px 0;
`;

export const HomeTestimonialHeadingContainer = styled.div`
display:flex;
justify-content:center;
align-items:center;
`;
export const HomeTestimonialHeadingEmojiIconContainer = styled.div`
position:relative;
`;

export const HomeTestimonialHeading = styled.h1`
font-family:var(--font-poppins);
font-weight:700;
font-size:40px;
text-align:center;
margin:20px 0;
text-transform:uppercase;
`;

export const HomeTestimonialCardContainer = styled.div`
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
gap:20px;
padding:20px;
`;

export const HomeTestimonialContentContainer = styled.div`
text-align:left;
padding:20px;
max-width:600px;
position:relative;
`;

export const HomeTestimonialSubHeading = styled.h1`
font-family:var(--font-poppins);
font-weight:600;
font-size:30px;
text-transform:uppercase;
`

export const HomeTestimonialContent = styled.p`
color: #FFFFFF;
font-family:var(--font-poppins);
font-size:20px;
font-weight:500;
text-transform:uppercase;
`;

export const HomeTestimonialParentCarouselContainer = styled.div`
  width: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const HomeTestimonialCarouselContainer = styled.div`
  overflow: hidden;
  width: 100%;
  max-width: 500px;
  margin: 0 auto; 
  scroll-behavior: smooth;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const HomeTestimonialSlider = styled.div`
  gap:20px;
  display: flex;
  overflow-x: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  & > div {
    scroll-snap-align: start;
  }
`;


export const HomeTestimonialCard = styled.div`
  flex: 0 0 100%;
  display:flex;
  flex-direction:column;
  justify-content:space-around;
  width: 100%;
  height: 350px;
  padding: 20px;
  background-color: #ffffff;
  color: #000000;
  overflow-wrap: break-word;
  white-space: normal;`;
export const HomeTestimonialButtonContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 500px;
  height: 50px;
  margin-top: 10px;
`;
export const HomeTestimonialCarausalLeftArrowButton = styled.button`
  position: absolute;
  left: 0;
  height: 100%;
  background: transparent;
  border: none;
  color: #555;
  font-size: 40px;
  cursor: none;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #FFFFFF;
  }
`;
export const HomeTestimonialCarausalRightArrowButton = styled.button`
  position: absolute;
  right: 0;
  height: 100%;
  background: transparent;
  border: none;
  color: #555;
  font-size: 40px;
  cursor: none;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #FFFFFF;
  }
`;

export const HomeTestimonialMessage = styled.p`
font-family:var(--font-roboto);
font-style:italic;
font-size:18px;
font-weight:500;
color: #232b2b;

`;

export const HomeTestimonialNameDesignationContainer = styled.div`
display:flex;
flex-direction:column;
`;

export const HomeTestimonialUserName = styled.h2`
font-family:var(--font-poppins);
color: #232b2b;
`;
export const HomeTestimonialUserDesignation = styled.h4`
font-family:var(--font-roboto);
color: #555555;
font-weight:500;
`;

export const HomeTestimonialStarRatingContainer = styled.div`
display:flex;
flex-direction:column;
`;

export const StarContainer = styled.div`
color: #ffba00;
font-size:35px;
`;

export const StartRatingNumberContainer = styled.div`
font-family:var(--font-roboto);
color: #232b2b;
font-weight:bold;
`;

// Project

export const ImageWrapper = styled.div`
width: fit-content;  
overflow: hidden;
animation-name: ${scaleImage};
animation-direction:alternate;
animation-duration:1s;
animation-timing-function:ease-in-out;
animation-iteration-count:infinite;
`;

export const ProjectTopBannerContainer = styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
text-align:center;
margin-top:80px;  
padding:50px;
`;

export const ProjectTopBannerHeading = styled.h1`
  font-family: var(--font-anton), sans-serif;
  font-size: 15vw;
  width: 100%;  
  height: auto; 
  text-align:center;
  font-weight:400;
  letter-spacing: 2px;
  color: #FFFFFF;
  text-transform: uppercase;
`;

export const ProjectTopBannerDescriptionMsg = styled.p`
font-family: var(--font-poppins);
color: #FFFFFF;
font-weight:600;
font-size:20px;
max-width:800px;
width:100%;
text-transform:uppercase;
`;

export const ProjectParentImageContainer = styled.div`
width:90%;
margin: 50px auto;
`;

export const ProjectCategoryHeadingFilterContainer = styled.div`
display:flex;
flex-direction:column;
`;

export const ProjectCategoryFilterContainer = styled.div`
display:flex;
flex-direction:row;
gap:20px;
`;

export const ProjectCategoryName = styled.div`
background-color: #1b1b1bff;
color: #FFFFFF;
font-family: var(--font-poppins);
font-weight:600;
padding:12px;
border-radius:8px;
`;

export const ProjectCategoryHeading = styled.h1`
font-size:40px;
color: #FFFFFF;
text-transform:uppercase;
font-family: var(--font-poppins);
color:transparent;
`;

export const ProjectImageContainer = styled.div`
 width: 100%;
 display:grid;
 grid-template-columns:repeat(auto-fill, minmax(400px, 1fr));
 gap:16px;
 background-color: transparent; 
 margin:40px 0; `;

export const ProjectImageContentBackgroundContainer = styled.div`
position:absolute;
top:0;
left:0;
height:100%;
width:100%;
background-color: rgba(244, 236, 236, 0.85);
z-index:1;
padding:40px;
color: #000000;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
overflow-wrap:break-word;
text-align:center;
gap:12px;
visibility:hidden;
opacity:0;
transition: visibility 0.50s ease-in-out, opacity 0.75s ease-in-out;
`;


export const ProjectImageWrapper = styled.div`
overflow:hidden;
cursor:none;
position:relative;
margin:12px;
transition:transform 0.50s ease-in-out;
box-sizing:border-box;
&:hover{
transform:translateY(-18px);
}
&:hover ${ProjectImageContentBackgroundContainer}{
visibility:visible;
opacity:1;
}
`;


export const ProjectHeading = styled.h1`
font-family: var(--syne);
font-weight:700;
font-size:25px;
text-transform:uppercase;
`;

export const ProjectNavigationButton = styled.button`
border:none;
background-color: #000000;
color: #FFFFFF;
font-size:18px;
font-family: var(--syne);
height:40px;
padding:12px;
border-radius:8px;
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
gap:6px;
&:hover ${Arrow}{
transform:rotate(-50deg);
}
`;

export const ProjectDescription = styled.p`
font-family: var(--font-plus-jakarta-sans), sans-serif;
font-weight:500;
`;

export const ProjectImage = styled.img`
object-fit:cover;
height:100%;
width:100%;
display:block;
margin:0;
padding:0;
border: none;
`;

// Project Slug
export const DisplayProjectSlugParentContainer = styled.div`
position:relative;
margin-top:80px;
`;
export const DisplayProjectSlugCarausalContainer = styled.div`
display:${({ $isActive }) => $isActive ? 'display' : 'none'};
width:100%;
overflow:hidden;
margin-top:80px;
height:calc(50vh - 80px);
`;

export const DisplayProjectSlugCarausalImageContaienr = styled.div`
display:flex;
width:max-content;
height:100%;
animation-name:${scrollSmooth};
animation-duration:${({ $animationDuration }) => `${$animationDuration}s`};
animation-iteration-count:infinite;
animation-timing-function:linear;
&:hover{
animation-play-state:pause;
}
`;

export const DisplayProjectSlugCarausalImage = styled.img`
object-fit:contain;
height:100%;
flex-shrink:0;
`;

export const DisplayProjectSlugCarausalContentCardContainer = styled.div`
background-color: #111111ff;
display:flex;
justify-content:center;
align-items:center;
color: #ffffff; 
gap:25px;
padding:50px;
`;

export const DisplayProjectImageSlugCarausalParentContainer = styled.div`
overflow:hidden;
height:500px;
width:400px;
`;

export const DisplayProjectImageSlugCarausal = styled.ul`
list-style-type:none;
display:flex;
flex-direction:column;
height:max-content;
`;

export const DisplayProjectImageSlugItem = styled.li`
height:500px;
width:400px;
`;

export const DisplayProjectSlugImage = styled.img`
object-fit:contain;
height:100%;
width:100%;
display:block;
`;

export const DispalyProjectSlugCarausalContentCardContainer = styled.div`
background-color:transparent;
display:flex;
flex-direction:column;
text-align:left;
color: #FFFFFF;
max-width:500px;
font-family:var(--font-poppins);
`;

export const DisplayProjectSlugCarausalContentHeading = styled.h1`
font-weight:700;
font-size:40px;
text-transform:uppercase;
`;
export const DisplayProjectSlugCarausalContentDescription = styled.p`
font-family:var(--font-poppins);
font-size:18px;
font-weight:600;
text-transform:uppercase;
`;

export const ProjectSlugImageListDisplayContainer = styled.div`
background-color:transparent;
display:flex;
flex-direction:column;
align-items:center;
box-sizing:border-box;
margin:0;
`;

export const ProjectSlugImageListDisplay = styled.ul`
display:flex;
flex-direction:row;
justify-content:center;
flex-wrap:wrap;
list-style-type:none;
box-sizing:border-box;
margin:0;
padding:0;
`;

export const ProjectSlugImageListItem = styled.li`
width:300px;
flex-shrink:1;
height:auto;
margin:5px;
`;

export const ProjectSlugImage = styled.img`
height:100%;
width:100%;
object-fit:contain;
`;

//  Display Image Full Size

export const DisplayImageFullSize = styled.div`
position:fixed;
top:0;
right:0;
left:0;
height:100%;
width:100%;
z-index:1002;
backdrop-filter:blur(10px);
background-color: rgba(0, 0, 0, 0.7);
transform:${({$isActive}) => $isActive ? 'scale(1)' : 'scale(0)'};
pointer-events:${({$isActive}) => $isActive ? 'auto' : 'none'};
transition: transform 1s linear;
`;

export const CloseButton = styled.button`
position:absolute;
top:10px;
right:10px;
color: #b9b5b5ff;
transition: color 0.50s ease-in-out;
background-color: transparent;
border:none;
font-size:50px;
&:hover{
color: #FFFFFF;
}
`;

export const ImageDisplay = styled.img`
position:absolute;
height:auto;
max-height:80vh;
width:80vw;
max-width:1200px;
object-fit:contain;
position:absolute;
top:50%;
left:50%;
transform:translate(-50%, -50%);
`;

export const LeftButton = styled.button`
position:absolute;
top:50%;
left:0px;
background-color:transparent;
color: #b9b5b5ff;
border:none;
font-size:80px;
transition:color 0.50s ease-in-out;
&:hover{
color: #FFFFFF;
} 
`;

export const RightButton = styled.button`
position:absolute;
top:50%;
right:0px;
background-color:transparent;
color: #b9b5b5ff;
border:none;
font-size:80px;
transition:color 0.50s ease-in-out;
&:hover{
color: #FFFFFF;
}
`;



// Home Our Project 
export const HomeOurProjectContainer = styled.div`
background-color: transparent;
margin: 25px 0;
padding:50px;
display:flex;
flex-direction:column;
align-items:center;
`;

export const HomeOurProjectHeading = styled.h1`
font-family:var(--font-poppins);
font-weight:700;
font-size:40px;
color: #FFFFFF;
text-transform:uppercase;
text-align:center;
`;

export const HomeOurProjectDescription = styled.p`
color: #ffffff;
font-family:var(--font-poppins);
font-weight:600;
font-size:20px;
text-align:center;
max-width:500px;
text-transform:uppercase;
`;

export const HomeOurProjectExploreButtonContainer = styled.div`
position:relative;
height:50px;
width:250px;
margin:18px 0; 
z-index: 0;
`;

export const HomeOurProjectExploreBackButton = styled.button`
position:absolute;
top:10px;
left:10px;
z-index:-1;
right:0;
height:100%;
width:100%;
border:solid 2px #FFFFFF;
background-color:transparent;
`;

export const HomeOurProjectExploreButton = styled.button`
position:absolute;
z-index: 1;
top:0;
left:0;
right:0;
height:100%;
width:100%;
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
font-size:16px;
font-family:var(--font-roboto);
background-color: #FFFFFF;
border:none;  
font-weight:700;
text-transform:uppercase;
transition:background-color 0.25s ease-in-out; 
&:hover{
background-color: #b9b8b8ff;
}
&:hover ${NavigateIcon}{
transform: rotate(-40deg);
}
`;

export const HomeOurProjectInfiniteImageScrollingContainer = styled.div`
width:80%;
max-width:1500px;
border:solid 1px #555555;
height:700px;
margin:30px 0;
display:flex;
flex-direction:row;
justify-content:space-evenly;
gap:10px;
overflow:hidden;
mask-image:linear-gradient(to top, transparent 0, black 200px, black calc(100% - 200px), transparent 100%);
-webkit-mask-image:linear-gradient(to top, transparent 0, black 200px, black calc(100% - 200px), transparent 100%);
`;

export const HomeOurProjectImageContainer = styled.ul`
display:flex;
flex-direction:column;
height:max-content;
flex-grow:1;
flex-shrink:1;
flex-basis:300px;
margin:0 2px;
list-style-type:none;
padding:0;
animation-name:${({ $isactive }) => $isactive ? scrollBottomInfinite : scrollTopInfinite};
animation-duration:420s;
animation-timing-function:linear;
animation-iteration-count:infinite;
&:hover{
animation-play-state:paused;
}
`;

export const HomeOurProjectImageListItem = styled.li`
width:100%;
height:auto;
margin:18px 0;
cursor:none;
`;

export const HomeOurProjectNameContainer = styled.div`
background-color: #000000;
font-family:var(--font-plus-jakarta-sans);
font-weight:600;
padding:18px;
color: #FFFFFF;
`;

export const HomeOurProjectImage = styled.img`
width:100%;
height:auto;
object-fit:contain;
`;

// Arrow Icon Bar in Home Page
export const HomeArrowIconBarContainer = styled.div`
display:flex;
flex-direction:column;
align-items:center;
color: #FFFFFF;
`;

// Home Our Valueable Clients 
export const HomeOurValueableClientParentContainer = styled.div`
margin: 25px 0;
color: #FFFFFF;
padding:50px;
display:flex;
flex-direction:column;
align-items:center;
`;

export const OurValueableClientHeading = styled.h1`
font-family:var(--font-poppins);
font-weight:700;
font-size:40px;
color: #FFFFFF;
text-transform:uppercase;
`;

export const OurValueableClientContainerWrapper = styled.div`
position:relative;
width:80%;
max-width:1500px;
margin:30px 0;
height:250px;
`;


export const OurValueableClientContainer = styled.div`
height:100%;
width:100%;
overflow:hidden;
display:flex;
flex-direction:row;
background-color: #FFFFFF;
mask-image:linear-gradient(to right, transparent 0, black 200px, black calc(100% - 200px), transparent 100%);
-webkit-mask-image:linear-gradient(to right, transparent 0, black 200px, black calc(100% - 200px), transparent 100%);
`;

export const HomeOurValueAbleCarausalContainer = styled.ul`
width:max-content;
list-style-type:none;
display:flex;
flex-direction:row;
cursor:none;
`;

export const HomeOurValueAbleCarausalListItem = styled.li`
width:300px;
height:auto;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
padding:5px;
`;
export const HomeOurValueAbleCarausalImage = styled.img`
object-fit:contain;
height:100%;
width:100%;
`;

export const OurValueableClientForwardButton = styled.button`
position:absolute;
top:50%;
right:-20px;
z-index:1000;
background-color: #555555;
color: #FFFFFF;
transform:translateY(-50%);
font-size:50px;
width:80px;
height:80px;
border-radius:50%;
border:none;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
transition:background-color 0.25s ease-in-out, color 0.25s ease-in-out;
&:hover{
background-color: #FFFFFF;
color: #555555;
}
`;
export const OurValueableClientBackwardButton = styled.button`
position:absolute;
top:50%;
left:-20px;
z-index:1000;
background-color: #555555;
color: #FFFFFF;
transform:translateY(-50%);
font-size:50px;
width:80px;
height:80px;
border-radius:50%;
border:none;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
transition:background-color 0.25s ease-in-out, color 0.25s ease-in-out;
&:hover{
background-color: #FFFFFF;
color: #555555;
}
`;

// Footer 
export const Hr = styled.hr`
border:1px solid #555555;
width:80%;
margin:0 auto;
`;
export const FooterParentContainer = styled.div`
display:flex;
flex-direction:row;
gap:20px;
justify-content:space-evenly;
flex-wrap:wrap;
color: #FFFFFF;
padding:50px;
width:80%;
margin:0 auto;
font-family:var(--font-poppins);
`;

export const LinkHeading = styled.h3`
  color: #FFFFFF;
  font-weight:700;
  width:fit-content;
  padding:4px 0;
  text-transform: uppercase;
  position: relative;
  &::after {
    content: '';
    position: absolute;
    background: #FFFFFF;
    height: 2px;
    width: 0%;
    bottom: 0;
    left: 0;
    transition:width 0.25s ease-in-out;
  }
`;;

export const FooterLinksContainer = styled.ul`
display:flex;
flex-direction:column;
list-style-type:none;
gap:6px;
&:hover ${LinkHeading}::after{
width:25%;
}
`;

export const FooterLinksItem = styled.li`
text-transform: uppercase;
display:flex;
flex-direction:row;
align-items:center;
gap:8px;
color: #c0bcbcff;
cursor:none;
font-size:16px;
font-family:var(--font-poppins);
font-weight:600;
width:fit-content;
transition:color 0.25s ease-in-out;
&:hover{
color: #FFFFFF;
}
&:hover ${NavigateArrow}{
transform:rotate(-45deg);
}
`;

export const FooterLinkSpan = styled.span`
height:auto;
padding:4px 0;
position:relative;
&::after{
position:absolute;
content:'';
height:1px;
width:0%;
bottom:0;
left:0;
background: #FFFFFF;
transition:width 0.25s ease-in-out;
}
&:hover::after{
width:100%;
}
`;

export const FooterAddressContainer = styled.div`
display:flex;
flex-direction:row;
&:hover ${CallIcon}{
color: #FFFFFF;
}
&:hover ${MailIcon}{
color: #FFFFFF;
}
`;

export const FooterAddress = styled.p`
color: #c0bcbcff;
cursor:none;
font-size:16px;
font-family:var(--font-poppins);
font-weight:600;
max-width:350px;
transition: color 0.25s ease-in-out;
text-transform:uppercase;
&:hover{
color: #FFFFFF;
}
`;
export const FooterEmail = styled.p`
color: #c0bcbcff;
cursor:none;
font-size:16px;
font-family:var(--font-poppins);
font-weight:600;
max-width:350px;
transition: color 0.25s ease-in-out;
&:hover{
color: #FFFFFF;
}
`;

// Not Found Page
export const NotFoundBgContainer = styled.div`
background-size:cover;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
text-align:center;
height:calc(100vh - 80px);
margin-top:80px;
text-align:center;
`;

export const NotFoundMsg = styled.h1`
font-family:var(--font-roboto);
color: #FFFFFF;
font-weight:400;
margin:20px;
`;

export const NotFoundButtonContainer = styled.div`
position:relative;
height:55px;
width:260px;
border:none;
`;

export const LongLeftButton = styled(FaArrowLeftLong)`
transition:transform 0.25s linear;
`;

export const NotFoundButton = styled.button`
position:absolute;
top:0;
right:0;
height:100%;
width:100%;
text-transform:uppercase;
font-family:var(--font-roboto);
font-size:20px;
font-weight:600;
z-index:1;
background-color: #FFFFFF;
border:none;
display:flex;
justify-content:center;
align-items:center;
gap:8px;
transition:background-color 0.25s linear;
&:hover {
background-color: #a39f9fff;
}
&:hover ${LongLeftButton}{
transform:rotate(45deg);
}

`;

export const NotFoundBackButton = styled.button`
position:absolute;
top:10px;
left:10px;
height:100%;
width:100%;
text-transform:uppercase;
font-family:var(--font-roboto);
font-size:20px;
font-weight:500;
z-index:0;
background-color: transparent;
border:solid 2px #FFFFFF;
`;

// About us 
export const AboutUsTopBannerContainer = styled.div`
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
margin-top:80px;
position:relative;
`;
export const AboutUsMainHeading = styled.h1`
  font-family: var(--font-anton), sans-serif;
  font-size: 18vw;
  width: 100%;  
  height: auto; 
  text-align:center;
  font-weight:400;
  letter-spacing: 2px;
  color: #FFFFFF;
  text-transform: uppercase;
  position:relative;
`;



export const WhyChooseUsMsgContainer = styled.div`
display:flex;
flex-direction:row;
justify-content:center;
align-items:center;
gap:15px;
margin-top:50px;
`;

export const WhyChooseUsHeading = styled.div`
font-family:var(--font-anton);
max-width:300px;
width:100%;
color: #FFFFFF;
font-size:100px;
line-height:100px;
font-weight:500;
text-transform:uppercase;
`;

export const WhyChooseUsMessageContainer = styled.div`
display:flex;
flex-direction:column;
text-align:left;
background-color: #FFFFFF;
color: #000000;
width:100%;
max-width:600px;
padding:50px;
font-size:20px;
font-family:var(--font-poppins);
font-weight:500;
text-transform:uppercase;
`;

export const ArrowIconContainer = styled.div`
display:flex;
flex-direction:row;
justify-content:center;
`;

export const WhyChooseUsDisplayCardParentContainer = styled.div`
  position: relative;
  width: 100%;
  height: auto; 
`;

export const WhyChooseUsDisplayCardChildItem = styled.div`
  height: 100vh;
  width: 100%;
  position: sticky;
  color: #FFFFFF;
  top: 0;
  z-index: ${({ $zIndex }) => $zIndex};
  background: #000000; 
  border-top:solid 2px #000000;
`;

export const WhyChooseUsDisplayChildCardContainer = styled.div`
margin-top:80px;
height:calc(100% - 80px);
// border:solid 12px green;
display:flex;

color: #FFFFFF;
padding:50px;
gap:20px;
`;



export const WhyChooseUsContentNumberListContainer = styled.div`
display:flex;
flex-direction:column;
// border:solid 2px red;

`;
export const DisplayCardNumber = styled.div`
color: #FFFFFF;
// border:solid 1px green;
height:fit-content;
font-family:var(--font-bebas-neue);
font-weight:400;
font-size:80px;
`;
export const WhyChooseUsContentListContainer = styled.ul`
display:flex;
flex-direction:column;
list-style-type:none;
// border:solid 2px blue;
font-family:var(--font-roboto);
font-size:15px;
text-transform:uppercase;
max-width:300px;
gap:10px;
`;

export const WhyChooseUsContentListItem = styled.li`
color: ${({ $isColor }) => $isColor ? '#FFFFFF' : '#aaa6a6ff'};
font-weight: ${({ $isColor }) => $isColor ? '500' : '400'};
`;

export const WhyChooseUsHeadingDescriptionCardContainer = styled.div`
display:flex;
flex-direction:column;
// border:solid 1px yellow;
max-width:400px;
width:100%;
`;

export const WhyChooseUsCardHeading = styled.h1`
color: #FFFFFF;
font-family:var(--font-bebas-neue);
text-transform:uppercase;
font-size:100px;
letter-spacing:2px;
font-weight:400;
line-height:100px;
`;

export const WhyChooseUsCardDescripton = styled.p`
color: #FFFFFF;
font-family:var(--font-poppins);
font-size:40px;
text-transform:uppercase;
line-height:50px;
color: #e1dadaff;
font-weight:600;
`;


// HeroSectionImage