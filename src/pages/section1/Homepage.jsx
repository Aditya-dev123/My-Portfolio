import Navbar from "./Navbar";
import { Coffee } from "lucide-react";
import { ArrowRight } from "lucide-react";

const Homepage = () => {
  return (
    <div className="h-screen w-full bg-gray-950 text-white">
      <center className="flex-wrap justify-self-centers content-center h-full w-full ">
        <div className="flex justify-center align-middle -mt-30">
          <div className="h-fit w-fit bg-red-200s bg-red-300 text-2xl px-6 py-3 rounded-full font-bold">
            Code{" </>"}
          </div>

          <h2 className="h-fit w-fit font-extrabold text-[180px] mx-0 mt-0 ">
            Frontend
          </h2>
        </div>

        <div className="flex justify-center-safe ">
          <span>
            <Coffee
              strokeWidth={3}
              className="h-fit w-fit bg-purple-500 px-3 py-3 mx-5 font-extrabold text-5xl rounded-full"
            />
          </span>
          <h2 className="font-extrabold text-[185px] h-fit w-fit mx-0 -mt-25">
            Developer
          </h2>
          <div className="flex justify-center align-middle content-center h-fit w-fit bg-red-200s bg-blue-400 text-2xl px-8 py-3 mx-5 rounded-4xl font-bold">
            React
          </div>
        </div>
        <div>
          <p className="text-2xl">
            Having a greate experience in creating good looking modern UI/UX
            designs and responsive websites <br></br>
            Is it I say i am <span className=" text-blue-300">Best</span> ??
            Naahh! i am just good at what i am doing
          </p>
        </div>
        <div className="bg-violet-600 flex justify-center align-bottom mt-6 h-fit w-fit border border-violet-400 pl-1.5 rounded-[5px]">
          <button className="h-fit w-fit font-bold text-sm py-1">
            View work
          </button>{" "}
          <span>
            <ArrowRight size={25} color="#c09adb" strokeWidth={1.5} />
          </span>
        </div>
      </center>
    </div>
  );
};

export default Homepage;
