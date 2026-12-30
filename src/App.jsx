import Homepage from "./components/pages/section1/Homepage";
import Navbar from "./components/pages/section1/Navbar";
import Section2 from "./components/pages/section2/section2";
import Section3 from "./components/pages/section3/Section3";
import Section4 from "./components/pages/section4/section4";
import Section5 from "./components/pages/section5/Section5";

const App = () => (
  <div className="bg-gray-950 text-white h-screen w-full flex flex-wrap ">
    <Navbar />
    <div className="scroll-auto h-11/12 overflow-y-scroll scrollbar-none">
      <section id="home">
        <Homepage />
      </section>
      <section id="about">
        <Section2 />
      </section>
      <section id="projects">
        <Section3 />
      </section>
      <section id="skills">
        <Section4 />
      </section>
      <section id="contact">
        <Section5 />
      </section>
    </div>
  </div>
);
export default App;
