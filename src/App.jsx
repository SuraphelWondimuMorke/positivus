import { useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router";
import ScrollIndicator from "./components/ScrollIndicator/ScrollIndicator";
import NavBar from "./components/NavBar/NavBar";
import Services from "./components/Services/Services";
import Hero from "./components/Hero/Hero";
import TrustedBy from "./components/TrustedBy/TrustedBy";
import Proposal from "./components/Proposal/Proposal";
import UseCases from "./components/UseCases/UseCases";
import WorkProcess from "./components/WorkProcess/WorkProcess";
import ContactUs from './components/ContactUs/ContactUs'
import Footer from "./components/Footer/Footer";

function ScrollToSection() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    document.getElementById(hash.slice(1))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToSection />
      <ScrollIndicator />
      <NavBar />
      <Hero />
      <TrustedBy />
      <Services />
      <Proposal />
      <UseCases />
      <WorkProcess />
      <ContactUs />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
