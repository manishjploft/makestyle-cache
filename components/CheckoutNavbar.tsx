import { logo } from "@/utils/constants";
import Image from "next/image";
import React from "react";

export default function CheckoutNavbar() {
  return (
    <div className="w-full bg-white py-6 shadow-sm shadow-black/10">
      <div className="container2 w-full mx-auto">
        <div className="w-full flex justify-center items-center">
          <Image
            src={logo}
            alt="Makestyle"
            height={400}
            width={700}
            className="object-contain h-16 scale-110"
          />
        </div>
      </div>
    </div>
  );
}
