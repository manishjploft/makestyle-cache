import { fetchSetting } from "@/features/setting/setting.action";
import React from "react";

const TopBanner = async () => {
  const setting = await fetchSetting();

  const formatNumber = (num: any) => {
    return new Intl.NumberFormat("nb-NO").format(num); // 'nb-NO' for Norwegian locale
  };

  return (
    <div className="w-full py-2 bg-primary flex justify-center overflow-hidden">
      <div className="flex flex-col xs:flex-row gap-3 text-center xs:text-start">
        <p className="text-white text-xs md:text-sm font-light uppercase">
          Gratis frakt over {formatNumber(setting.free_shipping_above)},-
        </p>
        <p className="text-white text-xs md:text-sm font-light uppercase xs:flex hidden">
          |
        </p>
        <p className="text-white text-xs md:text-sm font-light uppercase xs:flex hidden">
          Rask levering
        </p>
        <p className="text-white text-xs md:text-sm font-light uppercase xs:flex hidden">
          |
        </p>
        <p className="text-white text-xs md:text-sm font-light uppercase xs:flex hidden">
          Fagkunnskap
        </p>
      </div>
    </div>
  );
};

export default TopBanner;
