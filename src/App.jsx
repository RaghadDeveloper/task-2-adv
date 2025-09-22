import Benefits from "./components/Benefits/Benefits";
import Faq from "./components/Faq/Faq";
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
    </div>
  );
}

export default App;
