import Image from "next/image";
import Link from "next/link";
import React from "react";

const FeaturedMainBrand = () => {
  return (
    <>
      <section className="p-2 md:p-6 w-full my-10">
        <div className="relative container2 mx-auto bg-secondary shadow-none shadow-black/10 overflow-hidden rounded-none">
          <Link href="/merke/exuviance">
            <Image
              src="/assets/content/exuviance.jpeg"
              alt="Exuviance"
              height={938}
              width={2400}
              className="w-full h-full hover:opacity-90 transition-opacity duration-300 ease-in-out"
            />
          </Link>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-start w-full p-16">
            <h1 className="font-light uppercase text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-10 text-white">
              Exuviance achieve
            </h1>

            <Link
              href="/merke/exuviance"
              className="bg-white uppercase text-primary rounded-none hover:bg-secondary text-sm font-medium px-8 h-12 inline-flex items-center"
            >
              Se mer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturedMainBrand;
