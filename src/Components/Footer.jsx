import Image from 'next/image';
import {
    FooterParentContainer,
    Hr,
    FooterLinksContainer,
    LinkHeading,
    FooterLinksItem,
    FooterAddress,
    CallIcon,
    FooterAddressContainer,
    MailIcon,
    FooterLinkSpan, 
    FooterEmail
} from './GlobalStyled';
import { footerData } from './Data';

const Footer = () => {
    const filterQuickLinks = footerData.find((eachItem) => eachItem.id === 1);
    const filterSocialMediaLinks = footerData.find((eachItem) => eachItem.id === 2);
    return (
        <>
            <FooterParentContainer>
                <FooterLinksContainer>
                    <LinkHeading>{filterQuickLinks.name}</LinkHeading>
                    {
                        filterQuickLinks.data.map(({ id, name, icon, link }) => (
                            <FooterLinksItem key={id}>{icon} <FooterLinkSpan>{name}</FooterLinkSpan></FooterLinksItem>
                        ))
                    }
                </FooterLinksContainer>
                <FooterLinksContainer>
                    <LinkHeading>{filterSocialMediaLinks.name}</LinkHeading>
                    {
                        filterSocialMediaLinks.data.map(({ id, name, icon, link }) => (
                            <FooterLinksItem key={id}>{icon} <FooterLinkSpan>{name}</FooterLinkSpan></FooterLinksItem>
                        ))
                    }
                </FooterLinksContainer>
                <FooterLinksContainer>
                    <LinkHeading>Address</LinkHeading>
                    <FooterAddress>Plot No. 1, Shakti Khand 2, Indirapuram, Ghaziabad, Uttar Pradesh - 201014</FooterAddress>
                    <FooterAddressContainer>
                        <CallIcon />
                        <FooterAddress>+91 94129 90142, +91 99999 47685</FooterAddress>
                    </FooterAddressContainer>
                    <FooterAddressContainer>
                        <MailIcon />
                        <FooterEmail>dezynedge@gmail.com</FooterEmail>
                    </FooterAddressContainer>
                </FooterLinksContainer>
                <Image
                    src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1751366558/WhatsApp_Image_2025-07-01_at_16.06.18_f2e31bad_epl6cd.jpg'
                    height={150}
                    width={150}
                    alt='dezyn-edge-company-logo'
                    style={{ alignSelf: 'center' }}
                />
            </FooterParentContainer>
        </>
    )
}

export default Footer