import classNames from "classnames";
import React from "react";
import { useLocation } from "react-router-dom";
import { IconCard } from "./IconCard";

const FormulaCom = ({ data, Image, formulaImage, obj }) => {
  const location = useLocation();
  const terpeneArray = ["/myrcene", "/terpinolene", "/ocimen", "/pinene"];
  const linaloolPath = ["/linalool"];
  const linaloolPathCon = linaloolPath.some((linalool) =>
    location.pathname.includes(linalool)
  );
  const cond = terpeneArray.some((terpene) =>
    location.pathname.includes(terpene)
  );
  return (
    <>
      <div className="w-full px-8 sm:px-6 container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center my-16">
          <div>
            <h1 className="text-4xl font-bold font-heading text-primary mb-4">
              {obj.title}
            </h1>
            <p className="text-gray-custom mb-4  font-[Montserrat] font-medium text-[20px] leading-[24px]">
              {obj.desc}
            </p>
            <p className="text-gray-custom  font-[Montserrat] font-normal text-[17px] leading-[24px] ">
              {obj.subTitle}
            </p>
          </div>
          <div className="bg-gray-lighter rounded-lg shadow-md py-12 px-8 flex justify-center w-full max-w-lg m-auto">
            <img src={formulaImage} alt="Lavender field" className="w-36" />
          </div>
        </div>

        {/* Aspects Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading text-primary text-center mb-2 font-Nunito font-extrabold text-[36px] leading-[44px]">
            Aspect of {obj.title}
          </h2>
          <p className="text-primary mb-12 font-body max-w-lg text-center m-auto">
            {obj.aspectDes}
          </p>
          {cond && (
            <div
              className={classNames({
                "grid sm:grid-cols-2 md:grid-cols-4": cond,
                // "md:grid-cols-3 grid ": !cond,
              })}
            >
              {data.slice(0, 4).map((aspect, index) => (
                <IconCard
                  index={aspect.id}
                  icon={aspect.icon}
                  title={aspect.title}
                  description={aspect.description}
                />
              ))}
            </div>
          )}
          {cond ? (
            <div
              className={classNames({
                "grid   sm:grid-cols-2  md:grid-cols-3 ": true,
              })}
            >
              {data.slice(4).map((aspect, index) => (
                <IconCard
                  index={aspect.id}
                  icon={aspect.icon}
                  title={aspect.title}
                  description={aspect.description}
                />
              ))}
            </div>
          ) : linaloolPathCon ? (
            <>
              <div
                className={classNames({
                  "grid sm:grid-cols-2  md:grid-cols-3 ": true,
                })}
              >
                {data?.slice(0, 3).map((aspect, index) => (
                  <IconCard
                    index={aspect.id}
                    icon={aspect.icon}
                    title={aspect.title}
                    description={aspect.description}
                  />
                ))}
              </div>
              <div
                className={classNames({
                  "grid sm:grid-cols-2  md:grid-cols-2 ": true,
                })}
              >
                {data?.slice(3).map((aspect, index) => (
                  <IconCard
                    index={aspect.id}
                    icon={aspect.icon}
                    title={aspect.title}
                    description={aspect.description}
                  />
                ))}
              </div>
            </>
          ) : (
            <div
              className={classNames({
                "grid sm:grid-cols-2  md:grid-cols-3 ": true,
              })}
            >
              {data.map((aspect) => (
                <IconCard
                  index={aspect.id} 
                  icon={aspect.icon}
                  title={aspect.title}
                  description={aspect.description}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Image Section */}
        <div className=" rounded-lg overflow-hidden mb-14 max-w-4xl mx-auto">
          <img
            src={Image}
            alt="Linalool applications"
            className="w-full object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default FormulaCom;
