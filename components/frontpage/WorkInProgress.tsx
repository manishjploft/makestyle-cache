"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export default function WorkInProgress() {
  const [popup, setPopup] = useState(true);

  const handlePopUp = () => {
    setPopup(false);
    document.body.classList.remove("no-scroll");
  };
  useEffect(() => {
    document.body.classList.add("no-scroll");

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, []);

  return (
    <>
      {popup && (
        <div className="w-full h-full bg-primary">
          <div className="w-full container2 mx-auto">
            <div className="flex flex-col justify-center items-center py-20">
              <Image
                src="/assets/makestyle-wh.png"
                alt="Makestyle"
                height={400}
                width={700}
                className="object-contain h-48"
              />
              <h3 className="text-white font-light text-center py-10">
                Nettbutikken er under ombygging,
                <br /> Vi er <span onClick={handlePopUp}>tilbake</span> veldig
                snart!
              </h3>
              <p className="text-white font-light">
                Kontakt oss på post@makestyle.no
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
