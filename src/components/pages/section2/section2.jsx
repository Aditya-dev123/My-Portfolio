import React from "react";

const Section2 = () => {
  return (
    <div className="h-screen w-full bg-gray-950 text-white flex">
      <div className="h-full w-1/2 flex justify-start align-bottom items-center ">
        <div className="ml-25 -mt-20 ">
          <h1 className="font-mono text-5xl border-b pb-1 w-fit mb-20 text-violet-300">
            ABOUT
          </h1>
          <h1 className="text-[70px] font-bold ">The magic</h1>
          <h1 className="text-[65px] font-bold -mt-5">behind the Design</h1>
          <div className="h-fit w-2xl font-2xl my-5">
            <p className="text-2xl">
              {" "}
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni ad
              consectetur architecto incidunt quis. Amet totam, officiis
              expedita magnam voluptatibus eius fugit omnis. Maiores porro non
              quibusdam ad, dolor asperiores?
            </p>
          </div>
          <div className="h-fit w-fit mt-10 flex justify-between">
            <div>
              <h2 className="font-mono font-bold text-6xl text-blue-300">
                10+
              </h2>
              <p className="font-bold text-1xl mx-3">PROJECTS</p>
            </div>
            <div className="ml-16">
              <h2 className="font-mono font-bold text-6xl text-green-300 ml-2">
                5+
              </h2>
              <p className="font-bold text-1xl mx-3">LANGUAGE EXPERTISE</p>
            </div>
          </div>
        </div>
      </div>
      <div className=" h-full w-1/2 ">
        <div className="h-fit w-3/4 border border-white mt-20">
          <img src="https://static.vecteezy.com/system/resources/thumbnails/071/531/623/small/programming-coding-software-development-it-professional-working-on-computer-typing-code-late-at-night-photo.jpeg"></img>
        </div>
      </div>
    </div>
  );
};
export default Section2;
