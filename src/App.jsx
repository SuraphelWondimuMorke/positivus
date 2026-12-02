import ScrollIndicator from "./components/ScrollIndicator/ScrollIndicator";
import NavBar from "./components/NavBar/NavBar";
import Services from "./components/Services/Services";
import Hero from "./components/Hero/Hero";
import TrustedBy from "./components/TrustedBy/TrustedBy";
import Proposal from "./components/Proposal/Proposal";
import UseCases from "./components/UseCases/UseCases";
import './app.css'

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
  

    </>
    
  );
}

export default App;
