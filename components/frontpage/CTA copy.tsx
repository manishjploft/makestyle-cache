import Link from "next/link";
import React from "react";

const CTA = () => {
  return (
    <>
      <section className="p-2 md:p-6 w-full">
        <div className="relative container2 mx-auto bg-primary overflow-hidden">
          <div className="flex flex-wrap">
            <div className="w-full lg:w-1/2">
              <div className="py-10 px-4 md:px-11">
                <h3 className="mb-3 font-normal text-lg sm:text-xl md:text-2xl text-secondary uppercase">
                  Tilbud
                </h3>
                <h3 className="mb-14 font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-100">
                  Få opptil <span className="text-secondary">30% rabatt</span>{" "}
                  på utvalgte produkter nå
                </h3>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/salg"
                    className="bg-white uppercase text-primary rounded-none hover:bg-background hover:text-primary text-sm font-semibold px-8 h-12 inline-flex items-center transition duration-200"
                  >
                    Handle nå
                  </Link>
                  {/*
                  <a
                    href="#"
                    className="bg-secondary hover:bg-gray-50 text-primary rounded-full border border-secondary hover:border-primary focus:ring-4 focus:ring-gray-200 text-sm font-semibold px-8 h-12 inline-flex items-center transition duration-200"
                  >
                    Bli forhandler
                  </a>
                  */}
                </div>
              </div>
            </div>
            <div className="absolute w-full -rotate-45 h-[300px] bg-white/5 top-10 -right-96" />
            <div className="w-full lg:w-1/2">
              <img
                className="mx-auto lg:right-0 lg:top-0 object-cover"
                style={{ height: 340 }}
                src="/assets/content/evagarden-kit.webp"
                alt="Makestyle salg"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTA;
