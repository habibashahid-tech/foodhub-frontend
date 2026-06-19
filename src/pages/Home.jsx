import Hero from "./Hero";
import Services from "./Services";
import About from "./About";
import Menu from "./Menu";
import Reviews from "./Reviews";
import Newsletter from "./Newsletter";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
    <Navbar />
      <Hero />
      <Services />
      <About />
      <Menu />
      <Reviews />
      <Newsletter />
      <Footer/>
    </>
  );
};

export default Home;