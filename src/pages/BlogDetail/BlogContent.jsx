import React from "react";

function BlogContent() {
  return (
    <div className="mb-12">
      <h2 className="text-primary md:text-3xl mb-4 font-nunito font-extrabold text-2xl leading-[44px] tracking-normal">
        Lorem ipsum dolor sit
      </h2>
      <p className="text-primary sm:mb-16 mb-4 font-montserrat font-normal text-base leading-[23px] tracking-normal">
        Lorem ipsum dolor sit amet consectetur. Vel at neque risus prom
        adipiscing. Elit lorem nibh velit neque semper purus lectus lectus id
      </p>
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <ol className="list-decimal list-inside space-y-4 text-primary font-montserrat font-normal text-base leading-[23px] tracking-normal">
            <li className="mb-4">Lorem ipsum dolor sit amet consectetur.</li>
            <li>Lorem ipsum dolor sit amet consectetur.</li>
            <li className="md:w-[121%]">
              Lorem ipsum dolor sit amet consectetur. Ornare amet elit lorem
              sed.
            </li>
            <li>Lacus sed turpis tincidunt id aliquet risus feugiat in</li>
          </ol>
        </div>
        <div className="flex flex-col items-center md:items-end md:mt-[-40px] sm:mt-2">
          <img
            src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            alt="Planning on desk"
            className="rounded-lg sm:w-[77%] w-full h-[15rem] object-cover"
          />
          <p className="text-primary mt-2 w-[80%] text-center md:text-right font-montserrat font-normal text-base leading-[23px] tracking-normal">
            Lorem ipsum dolor sit amet consectetur. Sit pellentesque lacus urna
            bibendum
          </p>
        </div>
      </div>
      <p className="text-primary font-montserrat font-normal text-base leading-[23px] tracking-normal">
        Lorem ipsum dolor sit amet consectetur. Tortor sed egestas enim sed. Sed
        neque amet pellentesque scelerisque suspendisse magna amet risus. Varius
        praesent quis id aliquet metus pretium in. Vulputate nisi habitasse sit
        morbi adipiscing at. Congue vel mi nunc mortes augue nunc ornare non.
        Pretium
      </p>
    </div>
  );
}

export default BlogContent;
