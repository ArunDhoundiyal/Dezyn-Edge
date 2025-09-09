import Image from 'next/image';
import {
    NotFoundBgContainer,
    NotFoundMsg,
    NotFoundButton,
    NotFoundButtonContainer,
    NotFoundBackButton, 
    LongLeftButton
} from '@/Components/GlobalStyled';
const NotFound = () => {
    return (
        <NotFoundBgContainer>
            <Image
                src='https://res.cloudinary.com/dflmaiwxo/image/upload/v1755681198/flying_zdj2z7.png'
                alt='not-found-img'
                height={300}
                width={300}
                style={{ objectFit: 'contain' }} />
            <NotFoundMsg>404 | This requested page could not be found..!</NotFoundMsg>
            <NotFoundButtonContainer>
                <NotFoundBackButton />
                <NotFoundButton><LongLeftButton /> back to homepage</NotFoundButton>
            </NotFoundButtonContainer>
        </NotFoundBgContainer>
    )
}
export default NotFound