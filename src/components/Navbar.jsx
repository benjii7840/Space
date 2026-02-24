import { useState, useEffect } from "react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const container = document.querySelector(".overflow-x-scroll");
      if (!container) return;

      const scrollLeft = container.scrollLeft;
      const sectionWidth = window.innerWidth;

      // Calculate which section is visible based on scroll position
      if (scrollLeft < sectionWidth / 2) {
        setActiveSection("home");
      } else if (scrollLeft < sectionWidth * 1.5) {
        setActiveSection("destination");
      } else if (scrollLeft < sectionWidth * 2.5) {
        setActiveSection("crew");
      } else {
        setActiveSection("technology");
      }
    };

    const container = document.querySelector(".overflow-x-scroll");
    container?.addEventListener("scroll", handleScroll);

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const container = document.querySelector(".overflow-x-scroll");
    const element = document.getElementById(sectionId);

    if (container && element) {
      container.scrollTo({
        left: element.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="fixed top-0 w-full z-50">
      <div className="flex justify-between items-center">
        <div className="mt-5 ml-10">
          <img src="./assets/shared/logo.svg" />
        </div>

        <div className="w-96 h-px bg-gray-400 mt-5 mr-[-30px]"></div>

        <div className="bg-gray-500/30 p-4 mt-5">
          <div className="ml-5 mr-5 flex gap-8">
            <p
              onClick={() => scrollToSection("home")}
              className={`hover:border-b-2 hover:border-white cursor-pointer pb-2 ${
                activeSection === "home" ? "border-b-2 border-white" : ""
              }`}
              style={{
                fontFamily: "var(--font-barlow-condensed)",
                fontSize: "16px",
                color: "white",
              }}
            >
              <span className="font-bold">00</span> HOME
            </p>
            <p
              onClick={() => scrollToSection("destination")}
              className={`hover:border-b-2 hover:border-white cursor-pointer pb-2 ${
                activeSection === "destination" ? "border-b-2 border-white" : ""
              }`}
              style={{
                fontFamily: "var(--font-barlow-condensed)",
                fontSize: "16px",
                color: "white",
              }}
            >
              <span className="font-bold">01</span> DESTINATION
            </p>
            <p
              onClick={() => scrollToSection("crew")}
              className={`hover:border-b-2 hover:border-white cursor-pointer pb-2 ${
                activeSection === "crew" ? "border-b-2 border-white" : ""
              }`}
              style={{
                fontFamily: "var(--font-barlow-condensed)",
                fontSize: "16px",
                color: "white",
              }}
            >
              <span className="font-bold">02</span> CREW
            </p>
            <p
              onClick={() => scrollToSection("technology")}
              className={`hover:border-b-2 hover:border-white cursor-pointer pb-2 ${
                activeSection === "technology" ? "border-b-2 border-white" : ""
              }`}
              style={{
                fontFamily: "var(--font-barlow-condensed)",
                fontSize: "16px",
                color: "white",
              }}
            >
              <span className="font-bold">03</span> TECHNOLOGY
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
