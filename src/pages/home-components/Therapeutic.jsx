import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axios/axios";
import mainFlower from "../../assets/images/mainFlower.png";
import { Therapeuticdata } from "./therapeuticData";

const defaultTherapeutic = {
  heading: "Why Choose TerpWatch?",
  description: "We are dedicated to transparency, education, and helping you navigate the diverse world of cannabis with confidence. Whether you are a seasoned enthusiast or just starting your journey, TerpWatch is your trusted resource for optimizing your experience.",
  button1Text: "Sign up",
  button1Link: "/signup",
  button2Text: "Create Profile",
  button2Link: "/profile",
  heading2: "Your Personalized Experience Starts Here",
  effects: [
    { id: "1", title: "Search and Compare", description: "Find detailed terpene and cannabinoid breakdowns for flower products." },
    { id: "2", title: "Learn and Explore", description: "Access our extensive terpene and cannabinoid database to discover interaction with your body and mind." },
    { id: "3", title: "Stay Updated", description: "Never miss out on new strains or updates from dispensaries near you." },
  ]
};

const Therapeutic = () => {
  const navigate = useNavigate();
  const [therapeutic, setTherapeutic] = useState(defaultTherapeutic);

  useEffect(() => {
    axiosInstance
      .get("therapeutic-section")
      .then((res) => {
        const data = res.data;
        console.log("Frontend received data:", data);
        console.log("Effects from API:", data.effects);
        console.log("TherapeuticEffects from API:", data.therapeuticEffects);
        
        // Map API field names to our component field names
        const mappedData = {
          ...defaultTherapeutic,
          heading: data.mainHeading || data.heading || defaultTherapeutic.heading,
          description: data.description || defaultTherapeutic.description,
          button1Text: data.button1Text || defaultTherapeutic.button1Text,
          button1Link: data.button1Link || defaultTherapeutic.button1Link,
          button2Text: data.button2Text || defaultTherapeutic.button2Text,
          button2Link: data.button2Link || defaultTherapeutic.button2Link,
          heading2: data.heading2 || defaultTherapeutic.heading2,
          effects: data.effects || data.therapeuticEffects || defaultTherapeutic.effects,
        };
        console.log("Mapped effects:", mappedData.effects);
        setTherapeutic(mappedData);
      })
      .catch(() => {
        setTherapeutic(defaultTherapeutic);
      });
  }, []);

  const handleButton1Click = () => {
    navigate(therapeutic.button1Link || "/signup");
  };

  const handleButton2Click = () => {
    navigate(therapeutic.button2Link || "/profile");
  };

  // Merge API data with static icons
  const getEffectsWithIcons = () => {
    console.log("Current therapeutic effects:", therapeutic.effects);
    console.log("Static therapeutic data:", Therapeuticdata);
    
    return therapeutic.effects.map((effect, index) => {
      const staticEffect = Therapeuticdata[index];
      console.log(`Effect ${index}:`, effect, "Static effect:", staticEffect);
      return {
        ...effect,
        icon: staticEffect ? staticEffect.icon : ""
      };
    });
  };

  return (
    <div className="w-full py-2 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Column - Text Content */}
        <div>
          <h2 className="text-primary mb-4 font-nunito font-extrabold text-4xl">
            {therapeutic.heading}
          </h2>
          <p className="text-gray-custom mb-6 font-montserrat font-normal text-base">
            {therapeutic.description}
          </p>
          <div className="space-x-4 mb-4 btn-container">
            <button 
              className="bg-secondary hover:bg-secondary-light text-primary font-bold px-6 py-3 rounded-full"
              onClick={handleButton1Click}
            >
              {therapeutic.button1Text}
            </button>
            <button 
              className="bg-secondary hover:bg-secondary-light text-primary font-bold px-6 py-3 rounded-full"
              onClick={handleButton2Click}
            >
              {therapeutic.button2Text}
            </button>
          </div>
        </div>

        {/* Middle Column - Large Image */}
        <div className="lg:col-span-1">
          <img
            src={mainFlower}
            alt="Cannabis Plant"
            className="h-full rounded-xl object-cover m-auto"
          />
        </div>

        {/* Right Column - Effects Cards */}
        <div>
          <h2 className="text-primary mb-6 font-nunito font-extrabold text-3xl leading-10 mt-4 mx-6">
            {therapeutic.heading2}
          </h2>
          <div className="space-y-4">
            {getEffectsWithIcons().map((effect, index) => {
              console.log(`Rendering effect ${index}:`, effect);
              return (
                <div
                  key={effect.id || index}
                  className="bg-white p-4 flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <img
                      src={effect.icon}
                      alt="Therapeutic Icon"
                      className="w-5 h-5"
                    />
                  </div>
                  <div>
                    <h3 className="text-primary mb-1 font-nunito font-bold text-xl">
                      {effect.title}
                    </h3>
                    <p className="text-gray-custom font-montserrat font-normal text-base">
                      {effect.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Therapeutic;
