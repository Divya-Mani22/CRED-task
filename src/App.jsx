import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Cards from "./components/Cards";
import Testimonials from "./components/Testimonials";
import Security from "./components/Security";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";

function App() {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  return (
    <>

      {/* Scroll Progress */}
      <ScrollProgress />

      {loading ? (
        <Loader />
      ) : (
        <div className="bg-black overflow-hidden">

          <Navbar />

          <Hero />

          <About />

          <Features />

          <Cards />

          <Testimonials />

          <Security />

          <Footer />

        </div>
      )}

    </>
  );
}

export default App;