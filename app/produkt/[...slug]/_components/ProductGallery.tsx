"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
// import "swiper/css/navigation";
import "swiper/css/pagination";
import useProductDetailStore from "../store";

interface ProductGalleryProps {
  products: any;
  images: { product_thumb_small: string }[];
  mainImage: string;
}

const ProductGallery: React.FC<ProductGalleryProps> = ({
  products,
  images,
  mainImage,
}) => {
  const clearSelectedVariant = useProductDetailStore((state) => state.clearSelectedVariant);
  // When product changes, clear the selected variant
  useEffect(() => {
    clearSelectedVariant();
  }, [products?.product_id]); // or `product.slug`, based on your data

  const [selectedImage, setSelectedImage] = useState(mainImage);
  const selectedVariant = useProductDetailStore(
    (state) => state.selectedVariant
  );
  const [allImages, setAllImages] = useState<string[]>(
    [
      ...(selectedVariant ? [selectedVariant?.product_image || mainImage] : [mainImage]),
      ...(selectedVariant ? selectedVariant?.images?.length > 0 ? selectedVariant?.images.map((img:any) => img.product_thumb_small) : [] : images && images.length > 0
        ? images.map(img => img.product_thumb_small)
        : []),
    ]
  );

  useEffect(() => {
    setSelectedImage(
      selectedVariant ? selectedVariant?.product_image || mainImage : mainImage
    );
    setAllImages(
     [
      ...(selectedVariant ? [selectedVariant?.product_image || mainImage] : [mainImage]),
      ...(selectedVariant ? selectedVariant?.images?.length > 0 ? selectedVariant?.images.map((img:any) => img.product_thumb_small) : [] : images && images.length > 0
        ? images.map(img => img.product_thumb_small)
        : []),
    ]
    );
  }, [selectedVariant]);

  return (
    <div className="w-full lg:w-1/2 p-4">
      <div className="group pb-10">
        {allImages?.length > 0 ? (
          <Swiper
            modules={[Autoplay, Pagination]}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {allImages.map((item, i) => (
              <SwiperSlide key={i}>
                <img
                  src={item}
                  alt="Slide 1"
                  className="w-full product-image-detail"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div className="relative w-full h-auto rounded-xl transition duration-200 mb-4">
            <div className="w-full h-full relative aspect-square overflow-hidden">
              <img
                className="absolute inset-0 rounded-xl aspect-square w-full object-contain transform group-hover:scale-105 transition duration-200"
                src={selectedImage}
                alt={products?.product_name}
                height={700}
                width={700}
              />
              {products.special_price && (
                <>
                  <div className="absolute top-4 md:top-8 left-4 md:left-8">
                    <p className="font-base uppercase text-white bg-primary rounded-full px-3 mb-4 py-1 text-sm sm:text-sm md:text-base">
                      TILBUD
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductGallery;
