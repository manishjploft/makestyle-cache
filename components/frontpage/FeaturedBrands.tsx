import Link from "next/link";
import React from "react";

const brands = [
  {
    name: "Exuviance",
    href: "/merke/exuviance",
    imageSrc: "/assets/content/exuviance.webp",
    alt: "SOLARIUM",
  },
  {
    name: "Evagarden",
    href: "/merke/evagarden",
    imageSrc: "/assets/content/evagarden.jpg",
    alt: "Evagarden",
  },
  {
    name: "DIBI Milano",
    href: "/merke/dibi-milano",
    imageSrc: "/assets/content/dibi-milano.jpg",
    alt: "DIBI Milano",
  },
  {
    name: "Fab brows",
    href: "/merke/fab-brows",
    imageSrc: "/assets/content/fabbrows.jpg",
    alt: "Fab brows",
  },
  {
    name: "Solarium",
    href: "/merke/solarium",
    imageSrc: "/assets/content/solarium.webp",
    alt: "Solarium",
  },
  {
    name: "MAST",
    href: "/merke/mast",
    imageSrc: "/assets/content/mast.jpeg",
    alt: "MAST",
  },
];

const FeaturedBrands = () => {
  return (
    <>
      <section className="w-full">
        <div className="p-2 xs:px-4 container2 mx-auto w-full pt-12 pb-20">
          <h1 className="font-light text-3xl md:text-4xl text-center mb-2">
            Utforsk våre populære merker
          </h1>
          <div className="mb-12" />
          {/*
          <p className="text-gray-500 text-center text-lg mb-12">
     Vi leverer produkter fra mange kjente merker, se noen av dem her
          </p>
          */}

          <div className="flex flex-wrap mx-auto w-full -m-4 max-ww-[960px]">
            {brands.map((brand, i) => (
              <div
                key={i}
                className="w-full xs:w-1/2 lg:w-1/3 p-1 xs:p-2 sm:p-4"
              >
                <Link href={brand.href} className="group">
                  <div className="w-full h-full relative overflow-hidden rounded-none aspect-square">
                    <img
                      className="absolute inset-0 rounded-none w-full h-full object-cover transform group-hover:scale-105 transition duration-200"
                      src={brand.imageSrc}
                      alt={brand.alt}
                    />
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                    <div className="absolute left-2 sm:left-6 bottom-10 sm:bottom-16">
                      <h2 className="font-heading uppercase font-normal text-xl xs:text-xl sm:text-3xl md:text-4xl text-white">
                        {brand.name}
                      </h2>
                    </div>
                    <div className="absolute left-2 sm:left-6 bottom-2 sm:bottom-6">
                      <div className="bg-primary px-4 h-8 rounded-none flex items-center">
                        <span className="text-xs text-white uppercase font-semibold">
                          Se mer
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturedBrands;
