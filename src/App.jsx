import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import WhatsappFloat from "./components/WhatsappFloat";
import CallFloat from "./components/CallFloat";
import Plans from "./components/Plans";
import Contact from "./components/Contact";
import About from "./components/About";
import Gallery from "./pages/Gallery";
import Loader from "./components/Loader";
import { useEffect, useState } from "react";


function App() {
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 1800); // loader duration (1.8s)
  
      return () => clearTimeout(timer);
    }, []);
  
    if (loading) {
      return <Loader />;
    }
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>

      <Footer />
      <WhatsappFloat />
      <CallFloat />
    </BrowserRouter>
  );
}

export default App;
