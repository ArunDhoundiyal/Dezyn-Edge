import Image from 'next/image';
import {
    OurServicesBackground, 
    OurServicesCardContainer, 
    Heading, 
    CardContainer, 
    Card, 
    CardHeading, 
    CartHeadingDescriptionContainer, 
    CardDescription, 
    CardHeadingContainer, 
    Arrow,
    CardImageWrapper, 
    HoverCircleContainer, 
    IndicationArrowIcon, 
    IndicationArrowIconContainer
} from '@/Components/GlobalStyled';

import {ourServices} from '@/Components/Data';
const brandingIdentityData = ourServices.find((currentElement)=>currentElement.id === 1);
const digitalDesignDevData = ourServices.find((currentElement) => currentElement.id === 2);
const videoPhotoData = ourServices.find((currentElement) => currentElement.id === 3);
const creativeConsultingData = ourServices.find((currentElement) => currentElement.id === 4);

const HomeOurServices = () => {
    return (
        <OurServicesBackground>
            <OurServicesCardContainer>
                <Heading $isactive={(brandingIdentityData.id) % 2 === 0}>
                    {brandingIdentityData.category}
                </Heading>
                <CardContainer>
                    {
                      brandingIdentityData.data.map(({id,heading,description, icon, color})=> (
                        <Card key={id} $isactive={color}>
                            <HoverCircleContainer $isactive={color}></HoverCircleContainer>
                            <IndicationArrowIconContainer>
                                <IndicationArrowIcon  
                                alt='arrow-icon' 
                                height={50}  
                                width={50} 
                                src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752241879/arrow-down_tq2ovb.png' 
                                />
                            <CardImageWrapper>
                                <Image 
                                alt={`${heading}-${id}-image`} 
                                height={80} 
                                width={80} 
                                src={icon}
                                />
                            </CardImageWrapper>
                            </IndicationArrowIconContainer>

                             <CartHeadingDescriptionContainer>
                                <CardHeadingContainer>
                                    <CardHeading>{heading}</CardHeading>
                                    <Arrow />
                                </CardHeadingContainer>
                                
                                <CardDescription>{description}</CardDescription>
                             </CartHeadingDescriptionContainer>
                            
                        </Card>
                        
                      ))  
                    }
                </CardContainer>

            </OurServicesCardContainer>
            <OurServicesCardContainer>
                <Heading $isactive={(digitalDesignDevData.id) % 2 === 0}>
                    {digitalDesignDevData.category}
                </Heading>
                <CardContainer>
                    {
                      digitalDesignDevData.data.map(({id,heading,description, icon, color})=> (
                        <Card key={id} $isactive={color}>
                            <HoverCircleContainer $isactive={color}></HoverCircleContainer>
                            <IndicationArrowIconContainer>
                                <IndicationArrowIcon  
                                alt='arrow-icon' 
                                height={50}  
                                width={50} 
                                src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752241879/arrow-down_tq2ovb.png' 
                                />                            
                                <CardImageWrapper>
                                <Image 
                                alt={`${heading}-${id}-image`} 
                                height={80} 
                                width={80} 
                                src={icon}
                                />
                            </CardImageWrapper>
                            </IndicationArrowIconContainer>

                             <CartHeadingDescriptionContainer>
                                <CardHeadingContainer>
                                    <CardHeading>{heading}</CardHeading>
                                    <Arrow />
                                </CardHeadingContainer>
                                
                                <CardDescription>{description}</CardDescription>
                             </CartHeadingDescriptionContainer>
                            
                        </Card>
                        
                      ))  
                    }
                </CardContainer>

            </OurServicesCardContainer>
            <OurServicesCardContainer>
                <Heading $isactive={(videoPhotoData.id) % 2 === 0}>
                    {videoPhotoData.category}
                </Heading>
                <CardContainer>
                    {
                      videoPhotoData.data.map(({id,heading,description, icon, color})=> (
                        <Card key={id} $isactive={color}>
                            <HoverCircleContainer $isactive={color}></HoverCircleContainer>
                            <IndicationArrowIconContainer>
                                <IndicationArrowIcon  
                                alt='arrow-icon' 
                                height={50}  
                                width={50} 
                                src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752241879/arrow-down_tq2ovb.png' 
                                />                            
                                <CardImageWrapper>
                                <Image 
                                alt={`${heading}-${id}-image`} 
                                height={80} 
                                width={80} 
                                src={icon}
                                />
                            </CardImageWrapper>
                            </IndicationArrowIconContainer>

                             <CartHeadingDescriptionContainer>
                                <CardHeadingContainer>
                                    <CardHeading>{heading}</CardHeading>
                                    <Arrow />
                                </CardHeadingContainer>
                                
                                <CardDescription>{description}</CardDescription>
                             </CartHeadingDescriptionContainer>
                            
                        </Card>
                        
                      ))  
                    }
                </CardContainer>

            </OurServicesCardContainer>
            <OurServicesCardContainer>
                <Heading $isactive={(creativeConsultingData.id) % 2 === 0}>
                    {creativeConsultingData.category}
                </Heading>
                <CardContainer>
                    {
                      creativeConsultingData.data.map(({id,heading,description, icon, color})=> (
                        <Card key={id} $isactive={color}>
                            <HoverCircleContainer $isactive={color}></HoverCircleContainer>
                            <IndicationArrowIconContainer>
                                <IndicationArrowIcon  
                                alt='arrow-icon' 
                                height={50}  
                                width={50} 
                                src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752241879/arrow-down_tq2ovb.png' 
                                />                            
                                <CardImageWrapper>
                                <Image 
                                alt={`${heading}-${id}-image`} 
                                height={80} 
                                width={80} 
                                src={icon}
                                />
                            </CardImageWrapper>
                            </IndicationArrowIconContainer>

                             <CartHeadingDescriptionContainer>
                                <CardHeadingContainer>
                                    <CardHeading>{heading}</CardHeading>
                                    <Arrow />
                                </CardHeadingContainer>
                                
                                <CardDescription>{description}</CardDescription>
                             </CartHeadingDescriptionContainer>
                            
                        </Card>
                        
                      ))  
                    }
                </CardContainer>

            </OurServicesCardContainer>             
            </OurServicesBackground>
    );
}

export default HomeOurServices;
