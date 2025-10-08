import Link from "next/link";
import React from "react";

const CTA = () => {
  return (
    <>
      <section className="p-2 md:p-6 w-full">
        <div className="relative container2 mx-auto bg-primary overflow-hidden">
          <div className="flex flex-wrap">
            <div className="w-full lg:w-2/3">
              <div className="pt-10 lg:pb-10 px-4 md:px-11">
                <h3 className="mb-3 font-normal text-lg sm:text-xl md:text-2xl text-secondary uppercase">
                  Tilbud
                </h3>
                <h3 className="mb-4 font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-100">
                  Få opptil <span className="text-secondary">30% rabatt</span>{" "}
                  på utvalgte <br className="hidden xs:inline-block" />{" "}
                  produkter nå
                </h3>
              </div>
            </div>
            <div className="absolute w-full -rotate-45 h-[300px] bg-white/5 top-10 -right-96 z-20" />
            <div className="w-full lg:w-1/3 pb-8 lg:pb-0 z-30">
              <div className="py-4 px-4 md:px-11 w-full flex lg:justify-center items-center h-full">
                <Link
                  href="/salg"
                  className="bg-white uppercase text-primary rounded-none hover:bg-background hover:text-primary text-sm font-semibold px-8 h-12 inline-flex items-center transition duration-200"
                >
                  Handle nå
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CTA;
