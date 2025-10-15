import { Outlet } from 'react-router-dom';
import Navbar from '../core/components/Navbar';
import Footer from '../core/components/Footer';
import Newsletter from '../core/components/NewsLetter';
import HeroSection from '../core/components/HeroSection';
import ScrollToTop from '../utils/ScrollToTop';

const AppLayout = ({children}) => {
  return (
    <>
    <ScrollToTop />
    <Navbar />
    
    {children ? children : <Outlet />}
    {/* <Newsletter /> */}
    <Footer />
    </>
  )
}

export default AppLayout