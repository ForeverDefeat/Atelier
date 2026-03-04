import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Collection from "../components/Collection";
import Status from "../components/Status";
import WhyChooseUs from "../components/WhyChooseUs";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Collection />
      <Status />
      <WhyChooseUs />
      <Footer />
    </>
  );
}