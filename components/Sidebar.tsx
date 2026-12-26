import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useTheme } from "next-themes";

import {
  FaFileCode,
  FaDownload,
  FaHackerrank,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiVercel } from "react-icons/si";
import { GiDiploma } from "react-icons/gi";
import { MdOutlineLocationOn } from "react-icons/md";

import AdConsent from "./AdConsent";
import ChatButton from "./ChatButton";
import { DisplayDate } from "./getday";
import LanguageLink from "./LanguageLink";
import { trackContactConversion } from "../lib/adConversion";
import { textsOf } from "../lib/i18n";

const photo = (n: number) => `/images/Propic/ongun${n}.webp`;

const Sidebar = () => {
  const { theme, setTheme } = useTheme();
  const texts = textsOf(useRouter().pathname);
  // The server and the first paint show the same photo; a random one follows once the page has loaded.
  const [imgPath, setImgPath] = useState(photo(1));
  useEffect(() => {
    const timer = setTimeout(() => setImgPath(photo(Math.floor(Math.random() * 7))), 6000);
    return () => clearTimeout(timer);
  }, []);
  const changeTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div>
      <div className="w-[86%] max-w-[320px] aspect-square mx-auto p-1.5 rounded-full bg-gradient-to-tr from-[#7928ca] to-[#ff0080] sm:w-[74%] sm:max-w-[340px] md:w-[56%] md:max-w-[360px] lg:w-full lg:max-w-none">
        <div className="relative w-full h-full overflow-hidden rounded-full bg-gray-300 shadow-lg dark:bg-dark-200">
          <Image
            src={imgPath}
            alt="Ongun Demirağ profile photo"
            fill
            className="object-cover object-center rounded-full"
            sizes="(max-width: 1023px) 360px, 300px"
            priority
          />
        </div>
      </div>

      <p className="my-3 text-2xl font-medium sm:my-4 sm:text-3xl font-kaushan">
        <span> Ongun Demirağ </span>{" "}
      </p>

      <div className="flex items-center justify-center px-2 py-1 my-3 text-sm bg-gray-300 rounded-full dark:bg-dark-200">
        <FaFileCode className="w-7 h-7 " />{" "}
        <p className="px-3"> {texts.job} </p>
      </div>

      <a
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center px-2 py-1 my-3 text-sm transition duration-1000 bg-gray-300 rounded-full dark:bg-dark-200 group "
        href="https://drive.google.com/drive/folders/0B8f0SWVACBExTXBTR2ItTC1CVDQ?resourcekey=0-IbDYaTx566W_UTf5LpbXcQ&usp=sharing"
      >
        <GiDiploma className="w-8 h-8" />
        <div className="px-3">
          {texts.certificates}
          <span className="block max-w-0 group-hover:max-w-full transition-all duration-1000 h-0.5 bg-primary"></span>
        </div>
      </a>

      <a
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center px-2 py-1 my-3 text-sm transition duration-1000 bg-gray-300 rounded-full dark:bg-dark-200 group "
        href="https://drive.google.com/drive/folders/1Wwry3C6cCYPZtnnj1aN2i33l_hSQMB-d?usp=sharing"
      >
        <FaDownload className="w-7 h-7 " />{" "}
        <div className="px-3">
          {texts.resume}{" "}
          <span className="block max-w-0 group-hover:max-w-full transition-all duration-1000 h-0.5 bg-primary"></span>
        </div>
      </a>

      {/*  Social icon */}
      <div className="flex justify-around w-9/12 mx-auto my-5 text-secondary md:w-full ">
        <a
          title="Github"
          href="https://github.com/wodsuz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub
            className="w-8 h-8 cursor-pointer hover:text-primary "
            aria-label="github"
          />
        </a>
        <a
          title="Linkedin"
          href="https://www.linkedin.com/in/ongun-demirag"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin
            className="w-8 h-8 cursor-pointer hover:text-primary "
            aria-label="linkedin"
          />
        </a>
        <a
          title="Hackerrank"
          href="https://www.hackerrank.com/wodsuz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaHackerrank
            className="w-8 h-8 cursor-pointer hover:text-primary "
            aria-label="hackerrank"
          />
        </a>
        <a
          title="Vercel"
          href="https://vercel.com/wodsuz"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiVercel
            className="w-8 h-8 cursor-pointer hover:text-primary "
            aria-label="Vercel"
          />
        </a>
      </div>
      {/* Adress */}

      <div className="py-4 my-5 bg-gray-200 rounded-lg dark:bg-dark-200">
        <div className="flex items-center justify-center space-x-2">
          <MdOutlineLocationOn />
          <span> {texts.place}</span>
        </div>
        <p className="my-2 text-md lg:text-xs 2xl:text-sm">
          {" "}
          ongun@ongundemirag.com
        </p>
        {/*
  <p className="my-2 text-md lg:text-xs 2xl:text-sm">
          +48 572952381 | +90 5310231393
        </p>
          */}
      </div>
      {/* Email and Theme buttons */}
      <button
        aria-label={texts.email}
        type="button"
        className="w-10/12 px-5 py-2 text-sm text-white rounded-full px-15 bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
        onClick={() => {
          trackContactConversion();
          window.open("mailto:ongun@ongundemirag.com");
        }}
      >
        {texts.email}
      </button>
      <ChatButton />
      <button
        aria-label={texts.theme}
        type="button"
        onClick={changeTheme}
        className="w-10/12 px-5 py-2 my-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
      >
        {texts.theme}
      </button>
      <LanguageLink />
      <DisplayDate />
      <AdConsent />
    </div>
  );
};

export default Sidebar;
