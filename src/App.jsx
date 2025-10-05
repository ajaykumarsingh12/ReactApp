import React from "react";
import "./app.scss";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/hero/Hero";
import Parallax from "./Components/parallex/Parallax";
import Services from "./Components/servicess/Services";
import Portfoli from "./Components/portfolio/Portfoli";
import Contact from "./Components/contact/Contact";
import Cursor from "./Components/Cursor/Cursor";
// import Test from "./Test";
function App() {
  return (
    <div>
      <Cursor />
      <section id="Homepage">
        <Navbar />
        <Hero />
      </section>
      <section id="Services">
        <Parallax type="services" />
      </section>
      <section>
        <Services />
      </section>
      <section id="Portfolio">
        <Parallax type="portfolio" />
      </section>
      <Portfoli />
      <section id="Contact">
        <Contact />
      </section>
      {/* <Test /> */}
    </div>
  );
}
export default App;
