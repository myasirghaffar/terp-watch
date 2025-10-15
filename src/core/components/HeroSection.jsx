import { useNavigate } from "react-router-dom";

const HeroSection = ({ title, desc, breadCrumTitle, leftBreadCrumTitle }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-primary py-20 text-center text-white">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl md:text-5xl font-bold mb-6">{title}</h1>
        <p className="text-lg md:text-lg mb-8 max-w-2xl mx-auto">{desc}</p>
        <div className="flex items-center space-x-2 text-white text-sm justify-center">
          <a
            className="font-bold hover:text-secondary cursor-pointer border-b-2 pb-2"
            onClick={() => navigate("/")}
          >
            {leftBreadCrumTitle}
          </a>
          <span className="pb-2">/</span>
          <a className="pb-2">{breadCrumTitle}</a>{" "}
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
