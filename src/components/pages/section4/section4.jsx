import React from "react";
import { ArrowRight } from "lucide-react";

const Section4 = () => {
  return (
    <div className="h-screen w-full bg-gray-950 flex flex-wrap justify-around items-center text-white">
      <div className="h-full w-2/5 flex-wrap justify-center content-center items-center">
        <h1 className="font-bold text-6xl mb-20 -mt-10"> Selected Work</h1>
        <div className="overflow-hidden rounded-3xl">
          <img
            className="w-full"
            src="https://t3.ftcdn.net/jpg/10/20/44/98/360_F_1020449880_p3cSchElk8LTaegTywfplZLR9WHW25or.jpg"
          ></img>
        </div>
        <h2 className="w-full text-4xl font-mono mt-10">Nexus Fintech</h2>

        <h2 className="text-1xl font-mono ">Dashboard UI / System Design</h2>
      </div>
      <div className=" h-full w-1/3 flex-wrap justify-end content-center relative">
        <h1 className="font-bold text-1xl mb-60 flex justify-end text-violet-300">
          {" "}
          view more
          <ArrowRight size={20} />
        </h1>
        <div className="overflow-hidden rounded-2xl">
          <img
            className="h-3/4 w-full border border-e-gray-700"
            src="https://www.shutterstock.com/image-vector/trading-candlestick-chart-on-electronic-260nw-1433615831.jpg"
          ></img>
        </div>
        <h2 className="w-full text-4xl font-mono mt-10">Aura Apparel`</h2>

        <h2 className="text-1xl font-mono ">Ecommerce / WebGL Exceprience</h2>
      </div>
    </div>
  );
};
export default Section4;
