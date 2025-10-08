//import WorkInProgress from "@/components/frontpage/WorkInProgress";
import Hero from "@/components/frontpage/Hero";
import FeaturedProducts from "@/components/frontpage/FeaturedProducts";
import Features from "@/components/frontpage/Features";
import FeaturedMainBrand from "@/components/frontpage/FeaturedMainBrand";
import FeaturedBrands from "@/components/frontpage/FeaturedBrands";
//import Featured from "@/components/frontpage/Featured";
import CTA from "@/components/frontpage/CTA";
import NewsestProducts from "@/components/frontpage/NewestProducts";
//import Categories from "@/components/frontpage/Categories";
import FeaturedBrand from "@/components/frontpage/FeaturedBrand";
import Newsletter from "@/components/frontpage/Newsletter";
// import fetchSitemap from "@/components/fetchSitemap";

//import FeaturedBrand from "@/components/frontpage/FeaturedBrand";

export default function Home() {
  // fetchSitemap();
  return (
    <main className="flex min-h-screen flex-col items-center">
      {/*
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-50 w-full h-screen">
        <WorkInProgress />
      </div>
*/}
      <Hero />
      <FeaturedProducts />
      <Features />
      <FeaturedMainBrand />
      <FeaturedBrands />
      <CTA />
      <NewsestProducts />
      <FeaturedBrand />
      <Newsletter />

      {/*<Featured /> ANBEFALT FOR DEG */}
      {/*<Categories />*/}
      {/*ENDRE TIL FEATUREDCATEGORIES*/}
      {/*NYHETER (PRODUKTER ETTER NYESTE DATO*/}
    </main>
  );
}
