import { Helmet } from "react-helmet-async";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Results from "../components/Results";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => (
  <>
    <Helmet>
      <title>Cypel — Elite Cybersecurity Services</title>
      <link rel="canonical" href="https://cypel-security.vercel.app/" />
    </Helmet>
    <a href="#main" className="skip-link">Skip to content</a>
    <Header />
    <main id="main" className="flex-1">
      <Hero />
      <About />
      <Services />
      <Results />
      <Contact />
    </main>
    <Footer />
  </>
);

export default Index;
