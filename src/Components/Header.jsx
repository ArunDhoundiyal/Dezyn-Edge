'use client'
import {useState} from 'react';
import Image from 'next/image';

import {
    HeaderContainer, 
    ContactUsButton, 
    NavItemContainer, 
    NavItem, 
    NavCloseOpenButton, 
    OpenMenuIcon, 
    CloseMenuIcon,
    VerticalNavItemContainer, 
    VerticalNavItem, 
    IconWrapper, 
    ContactUsIcon, 
    NavItemSpan, 
    ContactUsButtonContainer, 
    ContactUsBackButton

} from './GlobalStyled';
import {NavData} from './Data';

const Header = () => {
    const [openNavBar, setOpenNavBar] = useState(false);
  return (
    <>
    <HeaderContainer>
        <Image 
        src={'https://res.cloudinary.com/dflmaiwxo/image/upload/v1751366558/WhatsApp_Image_2025-07-01_at_16.06.18_f2e31bad_epl6cd.jpg'} 
        alt='dezyn-edge' 
        height={50} 
        width={50}
        style={{margin:'0 50px', cursor:'pointer'}}
        />
        <NavItemContainer>
            {
                NavData.map(({id,navItem})=>{
                    if(id!==5) return (
                    <NavItem key={id}>
                        <NavItemSpan>
                        {navItem}
                        </NavItemSpan>
                    </NavItem>
                )})
            }
        </NavItemContainer>
        <ContactUsButtonContainer>
            <ContactUsBackButton />
        <ContactUsButton>Contact Us <ContactUsIcon /></ContactUsButton>
        </ContactUsButtonContainer>
            
        <NavCloseOpenButton onClick={()=>{setOpenNavBar(preState => !preState)}}>
            {openNavBar?<CloseMenuIcon/>:<OpenMenuIcon />}
            
        </NavCloseOpenButton>
    </HeaderContainer>
    <VerticalNavItemContainer $isactive={openNavBar}>
            {
                NavData.map(({id,navItem, icon})=>(
                    <VerticalNavItem key={id}>
                        <IconWrapper>{icon}</IconWrapper>
                        {navItem}
                    </VerticalNavItem>
                ))
            }    
    </VerticalNavItemContainer>

    </>
  )
}

export default Header