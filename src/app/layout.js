import Footer from '@/Components/Footer';
import { GlobalStyles } from '../Components/GlobalStyled';
import Header from '../Components/Header';
import CustomCursor from '@/Components/CustomCursor';
import ScrollingPercentage from '@/Components/ScrollingPercentage';
import { Poppins, Roboto, Anton, Geist, Syne, Plus_Jakarta_Sans, Bebas_Neue } from 'next/font/google';

const plusJankartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans'
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas-neue'
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins'
});
const roboto = Roboto({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-roboto'
});
const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton'
});
const geist = Geist({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-geist'
});
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--syne'
})

const RootLayout = ({ children }) => {
  return (
    <html lang='en' className={`
    ${poppins.variable} 
    ${anton.variable} 
    ${roboto.variable} 
    ${geist.variable} 
    ${syne.variable} 
    ${plusJankartaSans.variable}
    ${bebasNeue.variable}
    `}>
      <body>
        <GlobalStyles />
        <CustomCursor />
        <ScrollingPercentage />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}

export default RootLayout;