import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import Destination from "./components/Destination";
import Crew from "./components/Crew";
import Technology from "./components/Technology";

const App = () => {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <Navbar />

      <div
        className="flex overflow-x-scroll overflow-y-hidden snap-x snap-mandatory"
        style={{ height: "100vh", width: "100vw" }}
      >
        <section
          id="home"
          className="snap-start bg-cover bg-center flex-shrink-0"
          style={{
            width: "100vw",
            height: "100vh",
            backgroundImage: "url('./assets/home/background-home-desktop.jpg')",
          }}
        >
          <HomePage />
        </section>

        <section
          id="destination"
          className="snap-start bg-cover bg-center flex-shrink-0"
          style={{
            width: "100vw",
            height: "100vh",
            backgroundImage:
              "url('./assets/destination/background-destination-desktop.jpg')",
          }}
        >
          <Destination />
        </section>

        <section
          id="crew"
          className="snap-start bg-cover bg-center flex-shrink-0"
          style={{
            width: "100vw",
            height: "100vh",
            backgroundImage: "url('./assets/crew/background-crew-desktop.jpg')",
          }}
        >
          <Crew />
        </section>
        <section
          id="technology"
          className="snap-start bg-cover bg-center flex-shrink-0"
          style={{
            width: "100vw",
            height: "100vh",
            backgroundImage:
              "url('./assets/technology/background-technology-desktop.jpg')",
          }}
        >
          <Technology />
        </section>
      </div>
    </div>
  );
};

export default App;
