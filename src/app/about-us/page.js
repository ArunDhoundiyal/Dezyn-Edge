import Image from 'next/image';
import { whyChooseUsData } from '@/Components/Data';
import {
    AboutUsTopBannerContainer,
    AboutUsMainHeading,
    WhyChooseUsMsgContainer,
    WhyChooseUsHeading,
    WhyChooseUsMessageContainer,
    Hr,
    ArrowIconContainer,
    WhyChooseUsDisplayCardParentContainer,
    WhyChooseUsDisplayCardChildItem,
    WhyChooseUsDisplayChildCardContainer,
    WhyChooseUsContentNumberListContainer,
    DisplayCardNumber,
    WhyChooseUsContentListContainer,
    WhyChooseUsContentListItem,
    WhyChooseUsHeadingDescriptionCardContainer,
    WhyChooseUsCardHeading,
    WhyChooseUsCardDescripton
} from '@/Components/GlobalStyled';

WhyChooseUsContentNumberListContainer
const page = () => {
    return (
        <>
            <AboutUsTopBannerContainer>
               
                <AboutUsMainHeading>
                    About - us
                </AboutUsMainHeading>
              
            </AboutUsTopBannerContainer>

            <WhyChooseUsMsgContainer>
                <WhyChooseUsHeading>
                    Why Choose the Dezyn Edge?
                </WhyChooseUsHeading>
                <WhyChooseUsMessageContainer>
                    Since 2014, Dezyn Edge has been the creative powerhouse behind 100+ brands and
                    production houses, delivering compelling visual storytelling and dynamic branding
                    solutions. Based in Delhi, we have been revolutionizing businesses for over 11 years,
                    crafting powerful, disruptive, and visually stunning identities that leave a lasting
                    impression.
                    <br />
                    From video editing to Graphic
                    designing, from animation to print media, we bring brands to life through immersive
                    creativity and strategic storytelling.
                </WhyChooseUsMessageContainer>
            </WhyChooseUsMsgContainer>
            <ArrowIconContainer>
                <Image
                    src={'https://res.cloudinary.com/dflmaiwxo/image/upload/v1756215450/arrow_pi7ddp.png'}
                    height={300}
                    width={300}
                    alt='arrow-icon'
                    style={{ transform: 'rotate(135deg)', margin: '100px 0' }} />
            </ArrowIconContainer>
            <WhyChooseUsDisplayCardParentContainer $count={whyChooseUsData.length}>
                {whyChooseUsData.map(({ id, title, description, img }, index) => (
                    <WhyChooseUsDisplayCardChildItem
                        $zIndex={index}
                        key={id}
                    >
                        <WhyChooseUsDisplayChildCardContainer>

                            <WhyChooseUsContentNumberListContainer>
                                <DisplayCardNumber>{`0${id}`}</DisplayCardNumber>
                                <WhyChooseUsContentListContainer>
                                    {
                                        whyChooseUsData.map((data) => (
                                            <WhyChooseUsContentListItem
                                                $isColor={data.id === id}
                                                key={`${id}-${data.title}`}>
                                                {data.title}
                                            </WhyChooseUsContentListItem>
                                        ))
                                    }
                                </WhyChooseUsContentListContainer>
                            </WhyChooseUsContentNumberListContainer>

                            <WhyChooseUsHeadingDescriptionCardContainer>
                                <WhyChooseUsCardHeading>
                                    {title}
                                </WhyChooseUsCardHeading>
                                <WhyChooseUsCardDescripton>
                                    {description}
                                </WhyChooseUsCardDescripton>
                            </WhyChooseUsHeadingDescriptionCardContainer>
                            {/*  */}
                            <Image
                                src={img}
                                alt={`dezyn-edge-why-choose-us-img-${id}`}
                                width={500}   // Provide a large default width
                                height={500}   // Aspect ratio preserved
                                sizes="100vw"  // 👈 ensures it adapts to screen width
                                style={{ width: "100%", height: "auto" }}
                            />
                            {/*  */}
                        </WhyChooseUsDisplayChildCardContainer>

                    </WhyChooseUsDisplayCardChildItem>
                ))}
            </WhyChooseUsDisplayCardParentContainer>
        </>
    )
}

export default page

WhyChooseUsHeadingDescriptionCardContainer
WhyChooseUsDisplayChildCardContainer