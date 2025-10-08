// "use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { fetchSetting } from "@/features/setting/setting.action";
import { fetchBrandIcons } from "@/features/brand/brand.action";
import { auth } from "@/utils/auth.util";

export const dynamic = "force-dynamic";

const Hero = async () => {
  const session: any = await auth();
  const setting = await fetchSetting();
  // const brandList = await fetchBrandIcons();
  // const [authenticated, setAuthenticated] = useState(true);

  return (
    <>
      <section className="w-full bg-white overflow-hidden">
        <div className="relative w-full h-[300px] md:h-[400px] lg:h-[600px] z-10">
          <Image
            className="w-full h-full object-cover"
            src="/assets/content/makestyle-header-image.webp"
            //src={
            // setting?.banner_image ||
            // "/assets/content/makestyle-header-image.webp"
            //}
            alt="Makestyle - Vårens nyheter"
            height={600}
            width={1000}
            priority
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full">
            <h1 className="font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-10 text-white">
              {setting?.banner_heading}
            </h1>
            {/*setting?.banner_description && (
              <p className="text-white text-lg font-extralight mb-12 max-w-lg">
                {setting?.banner_description}
              </p>
            )*/}
            {setting?.banner_first_link && setting?.banner_first_button && ""}
            <Link
              href={setting?.banner_first_link || "/nyheter"}
              className="bg-white text-primary rounded-none hover:bg-secondary text-sm font-medium px-8 h-12 inline-flex items-center"
            >
              {setting?.banner_first_button
                ? setting?.banner_first_button
                : "Se nyheter"}
            </Link>
          </div>
        </div>

        <div className="flexx hidden flex-row gap-2 container3 items-center justify-center p-0 m-2">
          <div className="bg-white p-0.5 rounded-full">
            <div className="p-1.5 rounded-full" />
          </div>
          <div className="bg-white p-0.5 rounded-full">
            <div className="p-1.5 bg-secondary rounded-full" />
          </div>
          <div className="bg-white p-0.5 rounded-full">
            <div className="p-1.5 bg-secondary rounded-full" />
          </div>
        </div>
        <div className="relative w-full h-auto bg-white">
          <div className="top-4 left-0 w-full h-full bg-gradient-to-r from-white via-transparent to-white z-30 absolute"></div>
          <div className="w-full flex flex-row container3 items-center p-6 md:p-8 -m-4 overflow-hidden">
            {setting?.brands?.slice(0, 6).map((item: any, i: number) => {
              return (
                <div key={i} className="w-full min-w-24 p-2 md:p-4">
                  <img
                    className="mx-auto w-full grayscale object-contain h-8 md:h-10 lg:h-14"
                    src={item}
                    alt="Makestyle-brands"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
