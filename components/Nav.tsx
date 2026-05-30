"use client";
import Link from "next/link";
import Wrapper from "./Wrapper";
import { usePathname } from "next/navigation";
import path from "path";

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
              NExt App
            </h1>
          </div>
          {/* nav */}
          <div className="font-medium ease-in-out">
            {navLinks.map((navLink, index) => {
              return (
                <Link
                  key={index}
                  href={navLink.path}
                  className={`${
                    navLink.path === "/"
                      ? currPath === "/"
                      : currPath.startsWith(navLink.path)
                        ? "font-bold"
                        : ""
                  } hover:font-semibold mr-10 text-blue-950`}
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
