import Image from 'next/image';
import {
    BannerBgContainer,
    BannerMainHeading,
    BannerMainHeadingTwoContainer,
    BannerMainHeadingTwo,
    BannerContentCardContainer,
    NavigateIcon,
    BannerContactUsButtonContainer,
    BannerButton,
    BackButton,
    BannerDescription,
    HomeOurServices,
    HomeCardMainHeading,
    HomeOurServicesListItemContainer,
    HomeOurServicesListItem,
    HomeOurServicesHeadingDescriptionContainer,
    HomeOurServicesHeading,
    HomeOurServicesDescription,
    HomeOurServicesLogoContainer,
    HomeOurServicesButton,
    HomeCarausalContainer,
    HomeCarausalItemContainer,
    HomeCarausalImageListItem,
    HomeTestimonialBgContainer,
    HomeTestimonialContent,
    HomeTestimonialHeading,
    HomeTestimonialCardContainer,
    HomeTestimonialContentContainer,
    HomeTestimonialSubHeading,
    CardImageWrapper,
    HomeTestimonialHeadingContainer,
    HomeTestimonialHeadingEmojiIconContainer,
    HomeOurServiceArrowIcon,
    HomeArrowIconBarContainer
} from '../Components/GlobalStyled';
import HeroSectionScrollimg from '@/Components/HeroSectionScrollimg';
import { ourServices, homeBannerImage } from '../Components/Data';
import HomeTestimonial from '../Components/HomeTestimonial';
import HomeOurProject from '@/Components/HomeOurProject';
import HomeOurValueAbleClients from '@/Components/HomeOurValueAbleClients';

const Home = () => {
    return (
        <>
            <BannerBgContainer>
                <BannerContentCardContainer>
                    <BannerMainHeadingTwoContainer>
                        <Image
                            src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1751443079/shape_quraeb.png'
                            alt='arrow-icon'
                            height={60}
                            width={60}
                            style={
                                { position: 'absolute', right: '-60px', top: '-5px' }
                            }
                        />
                        <BannerMainHeadingTwo>
                            Transforming Brands | TELLING-STORIES | CREATING-IMPACT
                        </BannerMainHeadingTwo>
                    </BannerMainHeadingTwoContainer>
                    <BannerMainHeading>
                        Dezyn Edge – Where Creativity Meets Excellence!
                    </BannerMainHeading>
                    <BannerDescription>
                        {"Let’s shape your brand’s visual identity & make it unforgettable!"}
                        {/* Transform your ideas into reality to get impactful and unforgettable branding solutions. */}
                    </BannerDescription>
                    <BannerContactUsButtonContainer>
                        <BannerButton>know more about - us <NavigateIcon /></BannerButton>
                        <BackButton></BackButton>
                    </BannerContactUsButtonContainer>
                </BannerContentCardContainer>
                <HeroSectionScrollimg />
            </BannerBgContainer>
            {/* Infinte Carausal Horizontal Scroling effect  */}
            <HomeCarausalContainer>
                <HomeCarausalItemContainer>
                    {
                        homeBannerImage.map((currentElement, index) => (
                            <HomeCarausalImageListItem key={index}>
                                <Image
                                    src={currentElement}
                                    alt={`first-carausal-image-${index}`}
                                    height={120}
                                    width={120}
                                    unoptimized
                                />
                            </HomeCarausalImageListItem>
                        ))
                    }
                    {
                        homeBannerImage.map((currentElement, index) => (
                            <HomeCarausalImageListItem key={index}>
                                <Image
                                    src={currentElement}
                                    alt={`second-carausal-image-${index}`}
                                    height={120}
                                    width={120}
                                    unoptimized
                                />
                            </HomeCarausalImageListItem>
                        ))
                    }
                    {
                        homeBannerImage.map((currentElement, index) => (
                            <HomeCarausalImageListItem key={index}>
                                <Image
                                    src={currentElement}
                                    alt={`third-carausal-image-${index}`}
                                    height={120}
                                    width={120}
                                    unoptimized
                                />
                            </HomeCarausalImageListItem>
                        ))
                    }
                    {
                        homeBannerImage.map((currentElement, index) => (
                            <HomeCarausalImageListItem key={index}>
                                <Image
                                    src={currentElement}
                                    alt={`fourth-carausal-image-${index}`}
                                    height={120}
                                    width={120}
                                    unoptimized
                                />
                            </HomeCarausalImageListItem>
                        ))
                    }
                </HomeCarausalItemContainer>
            </HomeCarausalContainer>

            {/* Home Our Service Code */}
            <HomeOurServices>
                <HomeCardMainHeading>
                    Our Services
                </HomeCardMainHeading>
                <HomeOurServicesListItemContainer>
                    {
                        ourServices.map(({ id, img, category, categoryDescription }) => (
                            <HomeOurServicesListItem key={id}>
                                <HomeOurServiceArrowIcon />
                                <HomeOurServicesLogoContainer>
                                    <CardImageWrapper>
                                        <Image
                                            src={img}
                                            alt={`${category}-${id}`}
                                            height={100}
                                            width={100} 
                                            unoptimized
                                        />
                                    </CardImageWrapper>
                                    <Image
                                        src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752648500/right-down_ywiqzo.webp'
                                        alt='arrow-icon'
                                        height={90}
                                        width={90}
                                        style={{
                                            position: 'absolute',
                                            right: '-85px',
                                            top: '45px',
                                            transform: 'rotate(65deg)'
                                        }} 
                                        unoptimized
                                    />
                                </HomeOurServicesLogoContainer>
                                <HomeOurServicesHeadingDescriptionContainer>
                                    <HomeOurServicesHeading>{category}</HomeOurServicesHeading>
                                    <HomeOurServicesDescription>{categoryDescription}</HomeOurServicesDescription>
                                </HomeOurServicesHeadingDescriptionContainer>
                                <HomeOurServicesButton>Know More <NavigateIcon /></HomeOurServicesButton>
                            </HomeOurServicesListItem>

                        ))
                    }
                </HomeOurServicesListItemContainer>
            </HomeOurServices>
            {/* Testimonial */}
            <HomeTestimonialBgContainer>
                <HomeTestimonialHeadingContainer>
                    <HomeTestimonialHeadingEmojiIconContainer>
                        <Image
                            src={'https://res.cloudinary.com/dflmaiwxo/image/upload/v1753884056/love_fi2lbn.png'}
                            height={80}
                            width={80}
                            alt='testimonial-emoji'
                            style={{ position: 'absolute', top: '50%', right: '-90px', transform: 'translateY(-50%)' }} 
                            unoptimized
                        />

                        <HomeTestimonialHeading>
                            Testimonial
                        </HomeTestimonialHeading>
                    </HomeTestimonialHeadingEmojiIconContainer>

                </HomeTestimonialHeadingContainer>

                <HomeTestimonialCardContainer>
                    <HomeTestimonialContentContainer>
                        <Image
                            src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752241879/arrow-down_tq2ovb.png'
                            alt='testimonial-inverted-comma'
                            height={300}
                            width={300}
                            style={
                                {
                                    position: 'absolute',
                                    top: '-120px',
                                    right: '10px',
                                    transform: 'rotate(-60deg)'
                                }
                            } 
                            unoptimized
                        />
                        <Image
                            src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1752749040/quotes_carzs8.png'
                            alt='testimonial-inverted-comma'
                            height={60}
                            width={60}
                            unoptimized
                        />
                        <HomeTestimonialSubHeading>
                            What Our Client Say ..?
                        </HomeTestimonialSubHeading>
                        <HomeTestimonialContent>
                        {"Hear real stories from our clients and how we've made a difference in their journey."}
                        </HomeTestimonialContent>
                    </HomeTestimonialContentContainer>
                    <HomeTestimonial />
                </HomeTestimonialCardContainer>
            </HomeTestimonialBgContainer>
            <HomeOurProject />
            <HomeArrowIconBarContainer>
                <Image src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1754918565/swirly-scribbled-arrow_2_lhx6a1.png'
                    height={120}
                    width={120}
                    alt={'arrow-icon'}
                    style={{ transform: `rotate(140deg)` }}
                />
            </HomeArrowIconBarContainer>
            <HomeOurValueAbleClients />
        </>
    )
}

export default Home
