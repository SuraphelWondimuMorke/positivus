import ScrollIndicator from "./components/ScrollIndicator/ScrollIndicator";
import NavBar from "./components/NavBar/NavBar";
import Services from "./components/Services/Services";
import Hero from "./components/Hero/Hero";
import TrustedBy from "./components/TrustedBy/TrustedBy";
import Proposal from "./components/Proposal/Proposal";
import UseCases from "./components/UseCases/UseCases";
import WorkProcess from "./components/WorkProcess/WorkProcess";
import ContactUs from './components/ContactUs/ContactUs'

function App() {
  return (
    <>
      <ScrollIndicator />
      <NavBar />
      <Hero />
      <TrustedBy />
      <Services />
      <Proposal />
      <UseCases />
      <WorkProcess />
      <ContactUs />
      
    </>
  );
}

export default App;
