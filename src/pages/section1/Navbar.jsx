import { useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [active, setActive] = useState("home");

  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b-2 border-b-white bg-gray-950 pl-10 text-white">
      <div className="flex items-center gap-10">
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setActive(id)}
            className={`font-bold ${
              active === id ? "text-violet-600" : "text-white"
            } border-b ${active === id ? "border-violet-600" : "border-none"}`}
          >
            {label}
          </a>
        ))}
      </div>

      <h1 className="mx-2 font-mono text-3xl font-bold">Aditya Kumar</h1>

      <a
        href="#contact"
        className="mr-12 rounded-[5px] bg-violet-600 px-3 py-1 text-sm font-bold"
      >
        Hire me
      </a>
    </nav>
  );
};
export default Navbar;
