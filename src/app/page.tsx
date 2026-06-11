import Navbar from "../../components/navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Reviews from "./sections/Reviews";
import Pricing from "./sections/Pricing";
import HowItWorks from "./sections/HowItWorks";
import WhyFlowrence from "./sections/WhyFlowrence";
import Footer from "../../components/footer";
import OurLocations from "./sections/OurLocations";
import FAQs from "./sections/FAQs";


export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Reviews />
      <Pricing />
      <HowItWorks />
      <OurLocations />
      <WhyFlowrence />
      <FAQs />
      <Footer />
    </div>
  );
}
