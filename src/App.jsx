import { useEffect } from "react";
import { BrowserRouter, useLocation } from "react-router";
import DeferredSection from "./components/DeferredSection/DeferredSection";
import ScrollIndicator from "./components/ScrollIndicator/ScrollIndicator";
import NavBar from "./components/NavBar/NavBar";
import Hero from "./components/Hero/Hero";

const loadTrustedBy = () => import("./components/TrustedBy/TrustedBy");
const loadServices = () => import("./components/Services/Services");
const loadProposal = () => import("./components/Proposal/Proposal");
const loadUseCases = () => import("./components/UseCases/UseCases");
const loadWorkProcess = () => import("./components/WorkProcess/WorkProcess");
const loadContactUs = () => import("./components/ContactUs/ContactUs");
const loadFooter = () => import("./components/Footer/Footer");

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
      <DeferredSection load={loadTrustedBy} label="Trusted by" variant="trustedby" />
      <DeferredSection id="services" load={loadServices} label="Services" variant="services" />
      <DeferredSection load={loadProposal} label="Proposal" variant="proposal" />
      <DeferredSection id="usecase" load={loadUseCases} label="Case studies" variant="usecases" />
      <DeferredSection load={loadWorkProcess} label="Work process" variant="workprocess" />
      <DeferredSection id="contactus" load={loadContactUs} label="Contact us" variant="contact" />
      <DeferredSection load={loadFooter} label="Footer" variant="footer" />
    </BrowserRouter>
  );
}

export default App;
