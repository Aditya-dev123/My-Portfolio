import React from "react";
import { PencilRuler, SquareCode, FingerprintPattern } from "lucide-react";
import CardContent from "./cardContent";

const Section3 = () => {
  const cards = [
    {
      color: "#E57373",
      logo: <PencilRuler size={50} color={"#E57373"} />,
      heading: "UI/UX",
      innerContent:
        "Design intuitive user interfaces and seamless user experiences.",
      tags: ["Figma", "Prototyping"],
    },
    {
      color: "#86efac",
      logo: <SquareCode size={50} color={"#86efac"} />,
      heading: "Web Development",
      innerContent: "Build responsive and modern web applications.",
      tags: ["HTML", "CSS", "JavaScript"],
    },
    {
      color: "#8ec5ff",
      logo: <FingerprintPattern size={50} color="#8ec5ff" />,
      heading: "Mobile Design",
      innerContent: "Create native iOS and Android app layouts.",
      tags: ["Figma", "Wireframing"],
    },
  ];
  return (
    <div className="h-screen w-full bg-gray-950 text-white flex-wrap justify-center">
      <div className="font-mono h-fit w-full flex justify-center text-5xl">
        <h1 className="font-mono text-5xl border-b pb-1 w-fit text-violet-300">
          PROJECTS
        </h1>
      </div>
      <div className=" h-3/4 w-full flex content-stretch justify-center align-middle gap-10 items-center">
        {cards.map(function (elem, index) {
          return (
            <CardContent
              key={index}
              colour={elem.color}
              upperLogo={elem.logo}
              head={elem.heading}
              content={elem.innerContent}
              tags={elem.tags}
            />
          );
        })}
      </div>
    </div>
  );
};
export default Section3;
