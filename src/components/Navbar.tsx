"use client";
import { navLinks } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Navbar = () => {
  const [active, setActive] = useState<string>("");
  const [toggle, setToggle] = useState<boolean>(false);

  return (
    <nav className={`sm:px-16 px-6 w-full py-5 flex justify-center items-center fixed top-0 z-20 bg-primary`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          href={"/"}
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <Image src={"/logo.svg"} alt="logo" className="w-9 h-9 object-contain" width={36} height={36} />
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Anjali Rathi &nbsp;<span className="sm:block hidden">| QA Automation</span>
          </p>
        </Link>
        <ul className="list-none hidden sm:flex flex-row gap-10">
          {navLinks.map((link) => (
            <li
              key={link.id}
              onClick={() => {
                setActive(link.title);
              }}
              className={`${
                active == link.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
            >
              <Link href={`#${link.id}`}>{link.title}</Link>
            </li>
          ))}
        </ul>
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <Image
            alt="menu"
            src={toggle ? "/close.svg" : "/menu.svg"}
            width={28}
            height={28}
            className="cursor-pointer object-contain"
            onClick={() => {
              setToggle(!toggle);
            }}
          />
          {toggle && (
            <div className="black-gradient p-6 absolute top-20 right-0 mx-4 my-2 min-w-[140px] rounded-xl z-10">
              <ul className="list-none flex flex-col gap-4 items-start justify-end">
                {navLinks.map((link) => (
                  <li
                    key={link.id}
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(link.title);
                    }}
                    className={`${
                      active == link.title ? "text-white" : "text-secondary"
                    } hover:text-white font-poppins text-[16px] font-medium cursor-pointer`}
                  >
                    <Link href={`#${link.id}`}>{link.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
