import Benefits from "./components/Benefits/Benefits";
import ExploreMore from "./components/ExploreMore/ExploreMore";
import Faq from "./components/Faq/Faq";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Testimonials from "./components/Testimonials/Testimonials";

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Benefits />
      <Testimonials />
      <Faq />
      <ExploreMore />
      <Footer />
    </div>
  );
}

export default App;
