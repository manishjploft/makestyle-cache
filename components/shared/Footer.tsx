"use client";
import { whitelogo } from "@/utils/constants";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  const [menuData, setMenuData] = useState({
    brands: [],
    categories: [],
  });

  useEffect(() => {
    const fetchMenuData = async () => {
      try {
        const response = await axios.get(
          process.env.NEXT_PUBLIC_API_URL + "navmenu"
        );
        setMenuData(response.data.data); // Assuming `response.data` is an array of category items
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchMenuData();
  }, []);

  return (
    <>
      <section className="pt-20 bg-primary border-t-2 border-gray-300 w-full pb-32 overflow-hidden">
        <div className="container2 mx-auto px-4">
          <div className="pb-20 border-b border-white mb-4">
            <div className="flex flex-wrap -m-4">
              <div className="w-full lg:w-1/2 p-4">
                <Link href="/" className="inline-block mb-6">
                  <Image
                    className="h-20 w-full"
                    src={whitelogo}
                    alt="Makestyle.no"
                    height={50}
                    width={240}
                  />
                </Link>
                <div className="w-full flex flex-row ml-8 gap-4 items-center justify-start">
                  <a
                    href="https://www.facebook.com/MakestyleNo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition duration-200"
                  >
                    <FaFacebook size={24} />
                  </a>
                  <a
                    href="https://www.instagram.com/makestyle/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition duration-200"
                  >
                    <FaInstagram size={24} />
                  </a>
                  <a
                    href="https://www.youtube.com/user/Makestyleshop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-gray-300 transition duration-200"
                  >
                    <FaYoutube size={24} />
                  </a>
                </div>
              </div>
              <div className="w-full sm:w-1/3 lg:w-1/6 p-4">
                <p className="font-semibold uppercase text-white tracking-wide mb-6">
                  Våre varer
                </p>
                <ul className="flex flex-col gap-4">
                  {menuData?.categories.slice(0, 3).map((item: any, i) => {
                    return (
                      <li key={i}>
                        <Link
                          href={`/kategori/${item.slug}`}
                          className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                        >
                          {item.category_name}
                        </Link>
                      </li>
                    );
                  })}
                  <li>
                    <Link
                      href="/kategori"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Annet
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="w-full sm:w-1/3 lg:w-1/6 p-4">
                <p className="font-semibold uppercase text-white tracking-wide mb-6">
                  Mer
                </p>
                <ul className="flex flex-col gap-4">
                  <li>
                    <Link
                      href="/alle-produkter"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Alle produkter
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/alle-produkter"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Kategorier
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/salg"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Salg
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/nyheter"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Nyheter
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="w-full sm:w-1/3 lg:w-1/6 p-4">
                <p className="font-semibold uppercase text-white tracking-wide mb-6">
                  Makestyle
                </p>
                <ul className="flex flex-col gap-4">
                  {/*
                  <li>
                    <Link
                      href="/om-oss"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Om oss
                    </Link>
                  </li>
                      */}
                  {/*
                  <li>
                    <Link
                      href="#"
                      className="text-gray-900 tracking-wide font-light hover:text-primary transition duration-200"
                    >
                      Spor ordre
                    </Link>
                  </li>
                  */}

                  <li>
                    <Link
                      href="/minside"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Min side
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/kjopsvilkar"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Kjøpsvilkår
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/personvern"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Personvern
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/cookies"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Cookies
                    </Link>
                  </li>
                  {/*
                  <li>
                    <Link
                      href="/vilkar"
                      className="text-gray-100 tracking-wide font-light hover:text-gray-300 transition duration-200"
                    >
                      Kjøpsvilkår
                    </Link>
                  </li>
                  */}
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap w-full mx-auto -m-4">
            <div className="w-full py-8 px-4 text-center">
              <p className="text-gray-100">
                © {new Date().getFullYear()} MAKESTYLE. Alle rettigheter
                reservert
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
