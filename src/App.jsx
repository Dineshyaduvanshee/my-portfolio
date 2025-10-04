import React from "react";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import ChatGPT from "./components/ChatGPT";
import Footer from "./components/Footer";
import MapComponent from "./components/MapComponent";
import LiveWebsites from "./components/LiveWebsites";
import ResumeViewer from "./components/ResumeViewer";


const App = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1">
        <Hero />
        <LiveWebsites/>
        <Projects />
        <About />
        <Contact />       
        <ChatGPT />
        <LiveWebsites/>
        <ResumeViewer/>
         <section className="w-full">
        <MapComponent />
      </section>
      </main>

      {/* Map Section */}
      {/* <section className="w-full">
        <MapComponent />
      </section> */}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
