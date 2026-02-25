import Navbar from '../Layout/Navbar';
import Hero from "../Home/Hero.jsx";
import Categoria from "../Home/Categoria.jsx";
import Newsletter from "../Home/Newsletter.jsx";
import Footer from "../Layout/Footer.jsx";
import FeaturedProducts from "../Home/FeaturedProducts.jsx";

export default function Home() {
    return(
        <>
        <Navbar />
        <Hero/>
        <Categoria/>
        <FeaturedProducts/>
        <Newsletter/>
        <Footer/>
        </>
    );
}