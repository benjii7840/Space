import React from "react";

const Destination = () => {
  return (
    <>
      <div className="relative w-full h-full bg-cover bg-center overflow-hidden ">
        {/* Title */}
        <div className="flex gap-4 ml-40 mt-20">
          <p
            className="text-gray-400 font-bold"
            style={{
              fontFamily: "var(--font-barlow-condensed)",
              fontSize: "20px",
              letterSpacing: "4.72px",
            }}
          >
            01
          </p>
          <h1
            className="text-white uppercase"
            style={{
              fontFamily: "var(--font-barlow-condensed)",
              fontSize: "20px",
              letterSpacing: "4.72px",
            }}
          >
            PICK YOUR DESTINATION
          </h1>
        </div>

        {/* Main content - Image on left, text on right */}
        <div className="flex items-center justify-between px-40 mt-5 gap-20">
          {/* Left side - Image */}
          <img
            src="./assets/destination/image-mars.png"
            className="w-80 h-80 object-contain"
          />

          {/* Right side - Navigation and text */}
          <div className="flex flex-col gap-5 gap-20">
            {/* Planet navigation */}
            <div className="flex gap-5 text-white uppercase">
              <p
                className="hover:border-b-2 hover:border-white cursor-pointer pb-2"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontSize: "16px",
                  letterSpacing: "2.7px",
                }}
              >
                MOON
              </p>
              <p
                className="border-b-2 border-white cursor-pointer pb-2"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontSize: "16px",
                  letterSpacing: "2.7px",
                }}
              >
                MARS
              </p>
              <p
                className="hover:border-b-2 hover:border-white cursor-pointer pb-2"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontSize: "16px",
                  letterSpacing: "2.7px",
                }}
              >
                EUROPA
              </p>
              <p
                className="hover:border-b-2 hover:border-white cursor-pointer pb-2"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontSize: "16px",
                  letterSpacing: "2.7px",
                }}
              >
                TITAN
              </p>
            </div>

            {/* Planet info */}
            <div>
              <h1
                className="text-white uppercase"
                style={{
                  fontFamily: "var(--font-bellefair)",
                  fontSize: "60px",
                }}
              >
                MARS
              </h1>
              <p
                className="text-blue-200 mt-5 leading-8"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontSize: "15px",
                  lineHeight: "32px",
                }}
              >
                Don't forget to pack your hiking boots. You'll need them to
                tackle Olympus Mons, the tallest planetary mountain in our solar
                system. It's two and a half times the size of Everest!
              </p>

              {/* Divider line */}
              <div className="w-full mt-12 h-px bg-gray-600"></div>

              {/* Stats in horizontal layout */}
              <div className="flex gap-20 mt-8">
                <div>
                  <p
                    className="text-blue-200 uppercase"
                    style={{
                      fontFamily: "var(--font-barlow-condensed)",
                      fontSize: "14px",
                      letterSpacing: "2.36px",
                    }}
                  >
                    AVG. DISTANCE
                  </p>
                  <h2
                    className="text-white uppercase mt-3"
                    style={{
                      fontFamily: "var(--font-bellefair)",
                      fontSize: "28px",
                    }}
                  >
                    225 MIL. KM
                  </h2>
                </div>

                <div>
                  <p
                    className="text-blue-200 uppercase"
                    style={{
                      fontFamily: "var(--font-barlow-condensed)",
                      fontSize: "14px",
                      letterSpacing: "2.36px",
                    }}
                  >
                    EST. TRAVEL TIME
                  </p>
                  <h2
                    className="text-white uppercase mt-3"
                    style={{
                      fontFamily: "var(--font-bellefair)",
                      fontSize: "28px",
                    }}
                  >
                    9 MONTHS
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Destination;
