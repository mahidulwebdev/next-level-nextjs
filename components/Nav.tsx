"use client";
import Link from "next/link";
import Wrapper from "./Wrapper";
import { usePathname } from "next/navigation";

const navLinks = [
  {
    path: "/",
    title: "Home",
  },
  {
    path: "/products",
    title: "Products",
  },
  {
    path: "/about",
    title: "About Us",
  },
  {
    path: "/contact",
    title: "Contact",
  },
];

function Nav() {
  const currPath = usePathname();
  currPath;
  return (
    <div className="bg-blue-300 py-5">
      <Wrapper>
        <div className="flex justify-between">
          {/* header */}
          <div>
            <h1 className=" font-black font-sans text-2xl text-blue-950">
              Next Commerce
            </h1>
          </div>
          {/* nav */}
          <div className="font-medium ease-in-out">
            {navLinks.map((navLink, index) => {
              const isActive =
                navLink.path === "/"
                  ? currPath === "/"
                  : currPath === navLink.path ||
                    currPath.startsWith(navLink.path + "/");

              return (
                <Link
                  key={index}
                  href={navLink.path}
                  className={`${isActive ? "font-bold" : ""} hover:font-semibold mr-10 text-blue-950 `}
                >
                  {navLink.title}
                </Link>
              );
            })}
          </div>
        </div>
      </Wrapper>
    </div>
  );
}

export default Nav;
