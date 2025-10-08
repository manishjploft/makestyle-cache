"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { addToOrder } from "@/features/order/order.action";

export default function Page({ searchParams }: any) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // if (searchParams && Object.keys(searchParams).length > 0) {
    // alert("kkk");
    confirmOrder();
    // }
  }, []);

  const confirmOrder = async () => {
    const savedPayload = localStorage.getItem("orderPayload");

    if (savedPayload) {
      const parsedPayload = JSON.parse(savedPayload);
      parsedPayload.orderSessionId = localStorage.getItem('orderSessionId');
      setLoading(true);
      const token = localStorage.getItem('accessToken') || null
      
      const data = await addToOrder(parsedPayload, token);
      // alert("jjj")
      if (data.status) {
        setLoading(false);
        localStorage.removeItem('cart');
          localStorage.removeItem('accessToken');
          localStorage.removeItem('orderPayload');
          localStorage.removeItem('orderSessionId');
        router.push(`/bestillingsbekreftelse/${data.data.order_number}`);
      } else {
        setLoading(false);
        toast.dismiss();
        toast.error(data.message);
      }
    } else {
      toast.error("Something went wrong");
    }
  };

  return (
    <>
      <div className="w-full bg-background min-h-[60vh]">
        <div className="w-full mx-auto container2">
          <div className="w-full h-full flex justify-center items-center py-20">
            <div>
              <p className="text-lg font-semibold">Vipps Callback</p>
              <ul className="mt-4">
                {Object.entries(searchParams).map(([key, value]: any) => (
                  <li key={key} className="text-sm">
                    <strong>{key}</strong>: {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {loading && (
        <div className="loaderContainer">
          <div className="loader"></div>
        </div>
      )}
    </>
  );
}
