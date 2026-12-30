import { Mail, MapPin } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useEffect } from "react";

const Section5 = () => {
  const scrHeight = screen.height;
  const scrwidth = screen.width;

  console.log(screen.height, screen.width);
  return (
    <div className="h-screen w-full bg-gray-950 flex flex-wrap">
      <div className="h-full w-1/2 flex flex-wrap content-center">
        <div className="text-white flex flex-col justify-center content-center ml-25 pr-10">
          <div id="letCreateTogether" className="text-[100px] ">
            {" "}
            <h1>Let's</h1>
            <h1 className="text-violet-500">Create</h1>
            <h1>Together</h1>
          </div>
          <div className="text-2xl">
            <p className="mt-10">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae
              hic veritatis totam debitis! Ullam illum ut soluta nostrum qui.
              Autem ex veritatis quis eveniet, accusantium aperiam illo officia
              quasi corporis?
            </p>
            <div className="flex content-center w-fit mt-10 font-mono">
              <Mail className="mr-5 mt-1 text-violet-300" />
              aditya123@gmail.com
            </div>
            <div className="flex content-center w-fit mt-5 font-mono">
              <MapPin className="mr-5 mt-1 text-violet-300" />
              Bagbera Jamshedpur,Jharkhand
            </div>
          </div>
        </div>
      </div>
      <div className="h-full w-1/2 flex flex-wrap justify-end content-center text-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.target.reset(); // clears all inputs, no reload
          }}
          style={{ background: "#030720" }}
          className=" h-2/3 w-2/3 mr-20 flex flex-wrap flex-col justify-evenly content-center rounded-3xl"
        >
          <div className="h-fit w-5/6">
            <h1 className="font-bold text-2xl ml-1">NAME</h1>
            <input
              style={{ background: "#090730", color: "#fffafa" }}
              type="text"
              placeholder="Enter your name"
              className="w-full h-full rounded-2xl px-3 text-[20px] mt-2 "
            ></input>
          </div>
          <div className="h-fit w-5/6">
            <h1 className="font-bold text-2xl ml-1">EMAIL</h1>
            <input
              style={{ background: "#090730", color: "#fffafa" }}
              type="text"
              placeholder="Enter your email"
              className="w-full h-full rounded-2xl px-3 text-[20px] mt-2 "
            ></input>
          </div>
          <div className="h-fit w-5/6">
            <h1 className="font-bold text-2xl ml-1">MESSAGE</h1>
            <input
              style={{ background: "#090730", color: "#fffafa" }}
              type="text"
              placeholder="Tell me about your project"
              className="w-full h-30 rounded-2xl px-3 text-[20px] mt-2"
            ></input>
          </div>
          <button
            type="submit"
            className="bg-violet-400 font-mono text-[20px] font-bold h-11 rounded-2xl py-2 transform-none"
          >
            SEND TRANSMISSION
          </button>
        </form>
      </div>
      <div className="h-27 w-full bg-black flex flex-wrap justify-center content-center text-white ">
        <div className=" h-1/2 w-7/8 flex flex-wrap justify-between content-center ">
          <div className=" h-fit fit font-bold font-mono text-4xl">
            CREATIVE.CORE
          </div>
          <div className=" h-fit w-FIT font-bold font-mono text-1xl mt-2">
            @ 2026 CREATIVE.CORE - ENGINEERED FOR PRECISION
          </div>
          <div className=" h-fit w-1/3 font-bold font-mono text-1xl flex justify-evenly mt-2 gap-2">
            <a href="">{scrwidth < 1690 ? "like" : "linkedIn"}</a>
            <a href="https://x.com/yup_adi">Twitter</a>
            <a href="">Instagram</a>
            <a href="https://github.com/Aditya-dev123">
              {scrwidth < 1440 ? <FaGithub /> : "LinkedIn"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Section5;
