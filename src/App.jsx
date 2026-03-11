import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Departments from "./components/Departments";
import Doctors from "./components/Doctors";
import Services from "./components/Services";
import Appointment from "./components/Appointment";
import Facilities from "./components/Facilities";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingCall from "./components/FloatingCall";
import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div className="font-body">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Departments />
        <Doctors />
        <Services />
        <Appointment />
        <Facilities />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />

      {/* Floating elements */}
      <FloatingCall />
      <Chatbot />
    </div>
  );
}
