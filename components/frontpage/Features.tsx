import Image from "next/image";
import React from "react";

export default function Features() {
  return (
    <div className="w-full bg-white py-10">
      <div className="relative w-full bg-primary py-4 md:h-32 flex justify-center items-center overflow-hidden">
        <div className="absolute w-full -rotate-12 h-[300px] bg-white/5 top-10 -right-96" />
        <div className="mx-auto w-full container2 pb-2 px-4 z-40">
          <Image
            src="/assets/elements/features.png"
            alt="Fri frakt over 500,-"
            height={120}
            width={1000}
            className="w-full mx-auto h-auto max-w-[1000px]"
          />
        </div>
      </div>
    </div>
  );
}
