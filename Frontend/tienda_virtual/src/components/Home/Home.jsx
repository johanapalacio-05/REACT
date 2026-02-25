import Navbar from '../Layout/Navbar.jsx';
import Hero from './Hero';
import Featureproducts from './Featureproducts';
import Categoria from './Categoria';
import Newsletter from './Newsletter';
import Contacto from '../Contacto/Contacto.jsx';
import Footer from '../Layout/Footer.jsx';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Featureproducts />
      <Categoria />
      <Newsletter />
      <Footer />
    </>
  );
}