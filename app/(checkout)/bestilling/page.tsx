"use client";
import React, { useEffect, useState } from "react";
import { fetchCartItems, removeFromCart, updateCartItem } from "@/features/cart/cart.action";
import {
  fetchCustomerGroup,
  fetchUserDetails,
} from "@/features/customer/customer.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { addToOrder, addToOrderFirst } from "@/features/order/order.action";
import { toast } from "react-hot-toast";
import {
  calculateProductPrice,
  calculateProductPriceByShowPrice,
  getCustomerGroupDiscount,
} from "@/utils/price.util";
import { fetchSetting } from "@/features/setting/setting.action";
import Script from "@/node_modules/next/script";
import Image from "next/image";
import { klarnalogo, vippslogo } from "@/utils/constants";
import { MdOutlineLocalShipping } from "react-icons/md";
import { LiaShippingFastSolid } from "react-icons/lia";
import { FiShoppingBag } from "react-icons/fi";
import axios from "axios";
import qs from "querystring";
import { useServerAction } from "zsa-react";
import { BiRefresh, BiTrash } from "react-icons/bi";

declare global {
  interface Window {
    Klarna?: any;
  }
}

const Bestilling = () => {
  const session = useSession();
  const router = useRouter();
  const [carts, setCarts] = useState<any[]>([]); // Replace `any` with the actual cart item type if available.
  const [loading, setLoading] = useState(true);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalMVA, setTotalMVA] = useState(0);
  const [totalShippingCost, setTotalShippingCost] = useState(0);
  const [subTotalAmount, setSubTotalAmount] = useState(0);
  const [totalFinalDicount, setTotalFinalDiscount] = useState(0);
  const [setting, setSetting] = useState<any>({});
  const [customerGroups, setCustomerGroup] = useState([]);
  const [user, setUser] = useState<any>({});
  const [formData, setFormData] = useState({
    company_name: "",
    email: "",
    phone: "",
    street_name: "",
    zip_code: "",
    city: "",
    comment: "",
  });
  const removeFromCartAction = useServerAction(removeFromCart);
  const updateCartItemAction = useServerAction(updateCartItem);
  const [clientToken, setClientToken] = useState<string | null>(null);
  const [klarnaLoaded, setKlarnaLoaded] = useState<boolean>(false);
  const [containerMounted, setContainerMounted] = useState<boolean>(false);
  const [selectedPayment, setSelectedPayment] = useState("klarna");

  const [isOpen, setIsOpen] = useState(false);
  const [url, setUrl] = useState("");

  const [checkoutInitialized, setCheckoutInitialized] = useState(false);

  const [customerId, setCustomerId] = useState<any>();
  const [referenceOrderNumber, setReferenceOrderNumber] = useState();
  const [phoneError, setPhoneError] = useState("");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.vipps.no/vippsCheckoutSDK.js";
    script.async = true;
    script.onload = () => {
      console.log("Vipps Checkout SDK loaded successfully");
    };
    script.onerror = () => {
      console.error("Failed to load Vipps Checkout SDK");
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script); // Cleanup to prevent duplicate script loading
    };
  }, []);

  useEffect(() => {
    // Dynamically set the title and description
    document.title = "Bestilling"; // Set page title
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Bestilling");
    }
  }, []);

  useEffect(() => {
    const fetchCustomerGroupData = async () => {
      const fetchedCustomertGroup = await fetchCustomerGroup();
      setCustomerGroup(fetchedCustomertGroup);
    };

    fetchCustomerGroupData();
  }, []);

  useEffect(() => {
    if (session.status === "authenticated") {
      getUserDetails();
    }
  }, []);

  const getUserDetails = async () => {
    try {
      const fetchedUser = await fetchUserDetails();
      setUser(fetchedUser);
      setFormData({
        company_name: fetchedUser?.customer_name,
        email: fetchedUser?.email,
        phone: fetchedUser?.phone,
        street_name: fetchedUser?.address,
        zip_code: fetchedUser?.zip,
        city: fetchedUser?.city,
        comment: "",
      });
    } catch (error) {
      console.error("Error fetching cart items:", error);
    }
  };

  const loadCartItems = async () => {
    try {
      const fetchedSetting: any = await fetchSetting();
      setSetting(fetchedSetting);

      let fetchedCarts: any = [];

      if (session.status === "authenticated") {
        fetchedCarts = await fetchCartItems();
      } else {
        fetchedCarts = JSON.parse(localStorage.getItem("cart") || "[]");
      }

      setCarts(fetchedCarts);

      let total: any = 0;
      let subTotal = 0;
      let totalDiscount = 0;
      let totalMVA = 0;

      // Process each cart item
      fetchedCarts.forEach((item: any) => {
        // // Get the discount for the current product based on the customer group
        // const discount = getCustomerGroupDiscount(
        //   customerGroups,
        //   item.product.product_id,
        //   item.product.category_id
        // );

        // // Calculate the product prices based on the special price and discount
        // const {
        //   price,
        //   finalNormalPrice,
        //   finalSpecialPrice,
        //   shouldShowSpecialPrice,
        //   finalDiscount,
        // } = calculateProductPrice({
        //   price: item.product.price_inc_vat,
        //   vatrate: item.product.vatrate_percent,
        //   isVAT: false,
        //   specialPrice: item.product.special_price,
        //   customerGroupDiscount: discount ?? 0,
        // });

        // New

        var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
        var finalNormalPrice: number = 0;
        var finalSpecialPrice: number = 0;
        var price: number = 0;
        var finalPriceInVat: number = 0;

        const productData = item.product;

        // if (productData.pricelist.length > 0 && productData.has_pricelist) {
        //   var {
        //     discountedPrice,
        //     discount,
        //     customer_group_name,
        //     discountedPriceWithVat,
        //   } = calculateProductPriceByShowPrice({
        //     productData,
        //     customerGroups,
        //     priceIncVat: productData.price_inc_vat,
        //     isVAT: false,
        //   });

        //   if (customer_group_name === "") {
        //     var discount: any = getCustomerGroupDiscount(
        //       customerGroups,
        //       productData.product_id,
        //       productData.category_id
        //     );

        //     var {
        //       price,
        //       finalNormalPrice,
        //       finalSpecialPrice,
        //       shouldShowSpecialPrice,
        //       finalDiscount,
        //       finalPriceInVat,
        //     } = calculateProductPrice({
        //       price: productData.price_inc_vat,
        //       vatrate: productData.vatrate_percent,
        //       isVAT: false,
        //       specialPrice: productData.special_price,
        //       customerGroupDiscount: discount ?? 0,
        //     });
        //   }
        // } else {
        var discount: any = getCustomerGroupDiscount(
          customerGroups,
          productData.product_id,
          productData.category_id
        );

        var {
          price,
          finalNormalPrice,
          finalSpecialPrice,
          shouldShowSpecialPrice,
          finalDiscount,
          finalPriceInVat,
        } = calculateProductPrice({
          price: productData.price_inc_vat,
          vatrate: productData.vatrate_percent,
          isVAT: true,
          specialPrice: productData.special_price,
          customerGroupDiscount: discount ?? 0,
        });
        // }

        // New

        // Add the final special price to the total amount
        // if (productData.pricelist.length > 0 && productData.has_pricelist) {
        //   if (customer_group_name === "") {
        //     total +=
        //       item.quantity *
        //       (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice);
        //     subTotal += item.quantity * price;
        //     totalDiscount +=
        //       (price -
        //         (shouldShowSpecialPrice
        //           ? finalSpecialPrice
        //           : finalNormalPrice)) *
        //       item.quantity;
        //     totalMVA +=
        //       item.quantity *
        //       (finalPriceInVat -
        //         (shouldShowSpecialPrice
        //           ? finalSpecialPrice
        //           : finalNormalPrice));
        //   } else {
        //     total += item.quantity * discountedPrice;
        //     subTotal +=
        //       item.quantity * (discount === 0 ? discountedPrice : discount);
        //     totalDiscount +=
        //       ((discount === 0 ? discountedPrice : discount) -
        //         discountedPrice) *
        //       item.quantity;
        //     totalMVA +=
        //       item.quantity * (discountedPriceWithVat - discountedPrice);
        //   }
        // } else {
        total +=
          item.quantity *
          (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice);
        subTotal += item.quantity * price;
        totalDiscount +=
          (price -
            (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice)) *
          item.quantity;
        totalMVA +=
          item.quantity *
          (finalPriceInVat -
            (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice));
        // }

        // total += item.quantity * (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice);
        // subTotal += item.quantity * price;
        // totalDiscount += (price - (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice)) * item.quantity;
      });
      //console.log("fetchedSetting", fetchedSetting.shipping_cost_percentage);

      if (total < fetchedSetting.free_shipping_above) {
        const shipping_cost_percentage = fetchedSetting.shipping_cost;
        const shipping_cost = shipping_cost_percentage; // Calculate the shipping cost based on the percentage
        //console.log("total", total);
        //console.log("shipping_cost_percentage", shipping_cost_percentage);
        //console.log("shipping_cost", shipping_cost);

        const newTotalAmount = parseFloat(total) + parseFloat(shipping_cost); // Add the shipping cost to the total
        console.log("shipping_cost", shipping_cost);

        setTotalShippingCost(shipping_cost);
        setTotalAmount(newTotalAmount + totalMVA); // Set the new total amount with the shipping cost added
      } else {
        setTotalShippingCost(0);
        setTotalAmount(total + totalMVA);
      }
      // if (total < fetchedSetting.free_shipping_above) {
      //   const shipping_cost_percentage = fetchedSetting.shipping_cost;
      //   const shipping_cost = (total * shipping_cost_percentage) / 100;  // Calculate the shipping cost based on the percentage
      //   const newTotalAmount = total + shipping_cost;  // Add the shipping cost to the total
      //   setTotalShippingCost(shipping_cost);
      //   setTotalAmount(newTotalAmount);  // Set the new total amount with the shipping cost added
      // } else {
      //   setTotalAmount(total);
      // }

      // Set the calculated total amount
      // setSubTotalAmount(total + totalDiscount);  //tsuahr change
      setSubTotalAmount(total);

      setTotalFinalDiscount(totalDiscount);
      setTotalMVA(totalMVA);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCartItems();
  }, [customerGroups]);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // ✅ Run validation only for phone field
    // if (name === "phone") {
    //   if (!/^(4|9)\d{7}$/.test(value) && value !== "") {
    //     setPhoneError("Ugyldig telefonnummer");
    //   } else {
    //     setPhoneError("");
    //   }
    // }
  };

  const formatNumber = (num: any) => {
    return new Intl.NumberFormat("nb-NO").format(num); // 'nb-NO' for Norwegian locale
  };

  useEffect(() => {
    const loadKlarnaScript = () => {
      if (window.Klarna) {
        setKlarnaLoaded(true);
        return;
      }

      const script = document.createElement("script");
      script.src = "https://x.klarnacdn.net/kp/lib/v1/api.js";
      script.async = true;
      script.onload = () => {
        console.log("Klarna script loaded");
        setKlarnaLoaded(true);
      };
      script.onerror = () => console.error("Failed to load Klarna script.");
      document.body.appendChild(script);
    };

    loadKlarnaScript();
  }, []);

  // Ensure the container is in the DOM before initializing Klarna
  useEffect(() => {
    setContainerMounted(true);
  }, []);

  useEffect(() => {
    const loadKlarnaPayment = async () => {
      // if (!klarnaLoaded || !document.getElementById("klarna-container")) return;
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL_GLOBAL}klarna/create-session`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ totalAmount }), // Send totalAmount in the request body
          }
        );
        const data = await response.json();

        if (!data.client_token) {
          console.error("Missing or invalid Klarna client token:", data);
          return;
        }

        setClientToken(data.client_token);
        localStorage.setItem("orderSessionId", data.orderSessionId);
        if (window.Klarna) {
          window.Klarna.Payments.init({ client_token: data.client_token });

          window.Klarna.Payments.load(
            {
              container: "#klarna-container",
              payment_method_category: "pay_now",
            },
            {
              client_token: data.client_token,
            },
            (res: any) => {
              console.log("Klarna Payment Loaded", res);
            }
          );
        }
      } catch (error) {
        console.error("Error loading Klarna:", error);
      }
    };
    if (totalAmount) {
      loadKlarnaPayment();
    }
  }, [totalAmount]);

  const handlePayment = async (token: null, orderReference: any) => {
    if (!window.Klarna) {
      console.error("Klarna is not available.");
      return;
    }

    window.Klarna.Payments.authorize(
      {
        payment_method_category: "pay_now",
      },
      {},
      async (res: any) => {
        if (res.approved) {
          const authorizationToken = res.authorization_token;

          const cartItemsWithCalculatedPrices = carts.map((item: any) => {
            // New
            var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
            var finalNormalPrice: number = 0;
            var finalSpecialPrice: number = 0;
            var price: number = 0;
            var finalDiscount: number = 0;
            var totalMVA: number = 0;

            var PriceWithVat = 0;
            const productData = item.product;
            var discount: any = getCustomerGroupDiscount(
              customerGroups,
              productData.product_id,
              productData.category_id
            );

            var {
              price,
              finalNormalPrice,
              finalSpecialPrice,
              shouldShowSpecialPrice,
              finalDiscount,
              finalPriceInVat,
            } = calculateProductPrice({
              price: productData.price_inc_vat,
              vatrate: productData.vatrate_percent,
              isVAT: true,
              specialPrice: productData.special_price,
              customerGroupDiscount: discount ?? 0,
            });

            PriceWithVat = finalPriceInVat;
            return {
              product_id: item.product.product_id,
              product_name: item.product.product_name,
              quantity: item.quantity,
              vatrate_percent: item.product.vatrate_percent,
              price_inc_vat: PriceWithVat,
              finalNormalPrice,
              finalSpecialPrice: shouldShowSpecialPrice
                ? finalSpecialPrice
                : finalNormalPrice,
              finalDiscount,
            };
          });

          const payload: any = {
            delivery_address: {
              address: formData.street_name,
              zip: formData.zip_code,
              city: formData.city,
            },
            contact_person: {
              contact_person_name: formData.company_name,
              contact_person_email: formData.email,
              contact_person_phone: formData.phone,
            },
            reference: "",
            comment: formData.comment,
            cartData: cartItemsWithCalculatedPrices,
            totalAmount: totalAmount,
            totalMVA: totalMVA,
            shippingCharges: totalShippingCost,
            totalDiscountAmount: totalFinalDicount,
            authorization_token: authorizationToken,
            couponDiscountCode: couponDiscountCode ? couponDiscountCode : null,
            couponDiscountAmount: couponDiscountAmount
              ? couponDiscountAmount
              : null,
            orderReference: orderReference
          };

          try {
            const checkout: any = await axios.post(
              `${process.env.NEXT_PUBLIC_API_URL}createOrderForKlarna`,
              payload,
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );

            console.log("checkout", checkout);

            const finalizeData = checkout;

            if (finalizeData?.data?.status) {
              window.location.href = `/bestillingsbekreftelse/${orderReference}`;
              // await handleCheckout("klarna", token, orderReference);
              toast.success("Payment Successful!");
            } else {
              alert("Order Creation Failed: " + finalizeData?.message);
            }
          } catch (error) {
            console.error("Error finalizing Klarna order:", error);
            // alert("Finalization Error");
          }
        } else {
          toast.error("Payment Failed!");
        }
      }
    );
  };

  const handleCheckboxChange = (paymentMethod: any) => {
    setSelectedPayment(
      selectedPayment === paymentMethod ? null : paymentMethod
    );
  };

  const fieldLabels: Record<string, string> = {
    company_name: "Company Name",
    email: "Email",
    phone: "Phone",
    street_name: "Street Name",
    zip_code: "Zip Code",
    city: "City",
    comment: "Comment",
  };

  const validateForm = (): boolean => {
    const requiredFields = [
      "company_name",
      "email",
      "street_name",
      "zip_code",
      "phone",
      "city",
    ];

    for (const key of requiredFields) {
      const value = formData[key as keyof typeof formData];
      if (!value || typeof value !== "string" || value.trim() === "") {
        const fieldName = fieldLabels[key] || key;
        toast.error(`Feltet "${fieldName}" er påkrevd.`);
        return false;
      }
    }

    return true;
  };

  const handlePaymentConfirm = async () => {
    try {
      setPhoneError("");
      if (!formData.phone) {
        setPhoneError("Telefonnummer er påkrevd");
        return;
      }

      if (!/^(4|9)\d{7}$/.test(formData.phone)) {
        setPhoneError("Ugyldig telefonnummer");
        return;
      }

      if (!validateForm()) {
        return;
      }

      let token: any = null;
      setLoading(true);
      if (session.status === "authenticated") {
      } else {

        const userResponse = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}getDatabyMobile`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({ phone: formData.phone }),
          }
        );

        if (userResponse.ok) {
          const userData = await userResponse.json();
          console.log("userData.token", userData.token);
          token = userData.token;
          setCustomerId(userData.token);
        } else {
          const userData = {
            customer_email: formData.email,
            company_name: formData.company_name,
            customer_name: formData.company_name,
            customer_phone: formData.phone,
            address: formData.street_name,
            zip: formData.zip_code,
            city: formData.city,
          };

          const data = qs.stringify(userData);

          const url = process.env.NEXT_PUBLIC_API_URL + "register";
          const response = await axios({
            method: "post",
            url: url,
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
            data: data,
          });

          if (response.data.status === "200") {
            setCustomerId(response.data.token);
            token = response.data.token;
            // alert("success")
          } else {
            toast.error("Something went wrong");
            return;
          }
        }
      }

      // send order first 

      const cartItemsWithCalculatedPrices = carts.map((item: any) => {
        var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
        var finalNormalPrice: number = 0;
        var finalSpecialPrice: number = 0;
        var price: number = 0;
        var finalDiscount: number = 0;
        var totalMVA: number = 0;

        var PriceWithVat = 0;
        const productData = item.product;
        var discount: any = getCustomerGroupDiscount(
          customerGroups,
          productData.product_id,
          productData.category_id
        );

        var {
          price,
          finalNormalPrice,
          finalSpecialPrice,
          shouldShowSpecialPrice,
          finalDiscount,
          finalPriceInVat,
        } = calculateProductPrice({
          price: productData.price_inc_vat,
          vatrate: productData.vatrate_percent,
          isVAT: true,
          specialPrice: productData.special_price,
          customerGroupDiscount: discount ?? 0,
        });

        PriceWithVat = finalPriceInVat;
        return {
          product_id: item.product.product_id,
          product_name: item.product.product_name,
          quantity: item.quantity,
          vatrate_percent: item.product.vatrate_percent,
          price_inc_vat: PriceWithVat,
          finalNormalPrice,
          finalSpecialPrice: shouldShowSpecialPrice
            ? finalSpecialPrice
            : finalNormalPrice,
          finalDiscount,
        };
      });

      const payload: any = {
        delivery_address: {
          address: formData.street_name,
          zip: formData.zip_code,
          city: formData.city,
        },
        contact_person: {
          contact_person_name: formData.company_name,
          contact_person_email: formData.email,
          contact_person_phone: formData.phone,
        },
        reference: "",
        comment: formData.comment,
        cartData: cartItemsWithCalculatedPrices,
        totalAmount: totalAmount,
        totalMVA: totalMVA,
        shippingCharges: totalShippingCost,
        totalDiscountAmount: totalFinalDicount,
        paymentMethod: selectedPayment,
        couponDiscountCode: couponDiscountCode ? couponDiscountCode : null,
        couponDiscountAmount: couponDiscountAmount
          ? couponDiscountAmount
          : null,
        vipps_order_type: 'checkout'
      };

      const dataFirst = await addToOrderFirst(payload, token);
      const data = await addToOrder(payload, token);

      // console.log("data", data);

      if (data.status) {
        // localStorage.setItem("order_number", data.data.order_number);
        setReferenceOrderNumber(data.data.reference_order_number);
      } else {
        if (session.status === "authenticated") {
          loadCartItems();
        } else {
          if (data?.errors?.length > 0) {
            const productsList = data.errors;
            const fetchedCarts = JSON.parse(localStorage.getItem("cart") || "[]");
            productsList.forEach((errorItem: any) => {
              const existingItemIndex = fetchedCarts.findIndex(
                (item: any) => item.product_id === errorItem.product_id
              );
              if (existingItemIndex !== -1) {
                fetchedCarts[existingItemIndex].product.available_stock = errorItem.available_stock;
                localStorage.setItem("cart", JSON.stringify(fetchedCarts));
              }
            });
            setCarts(fetchedCarts);
          }
        }

        toast.error(data.message);
        return;
      }
      const orderReference = data.data.reference_order_number;
      // end order first
      if (selectedPayment === "klarna") {
        handlePayment(token, orderReference);
      } else {
        try {
          handleCheckout("vipps", token, orderReference);
        } catch (error) {
          console.error("Error processing Vipps payment:", error);
          toast.error("Failed to process Vipps payment.");
        }
      }
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (type: string, token: any, orderReference: any) => {
    try {
      setLoading(true);
      const cartItemsWithCalculatedPrices = carts.map((item: any) => {
        var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
        var finalNormalPrice: number = 0;
        var finalSpecialPrice: number = 0;
        var price: number = 0;
        var finalDiscount: number = 0;
        var totalMVA: number = 0;

        var PriceWithVat = 0;
        const productData = item.product;
        var discount: any = getCustomerGroupDiscount(
          customerGroups,
          productData.product_id,
          productData.category_id
        );

        var {
          price,
          finalNormalPrice,
          finalSpecialPrice,
          shouldShowSpecialPrice,
          finalDiscount,
          finalPriceInVat,
        } = calculateProductPrice({
          price: productData.price_inc_vat,
          vatrate: productData.vatrate_percent,
          isVAT: true,
          specialPrice: productData.special_price,
          customerGroupDiscount: discount ?? 0,
        });

        PriceWithVat = finalPriceInVat;
        return {
          product_id: item.product.product_id,
          product_name: item.product.product_name,
          quantity: item.quantity,
          vatrate_percent: item.product.vatrate_percent,
          price_inc_vat: PriceWithVat,
          finalNormalPrice,
          finalSpecialPrice: shouldShowSpecialPrice
            ? finalSpecialPrice
            : finalNormalPrice,
          finalDiscount,
        };
      });

      const payload: any = {
        delivery_address: {
          address: formData.street_name,
          zip: formData.zip_code,
          city: formData.city,
        },
        contact_person: {
          contact_person_name: formData.company_name,
          contact_person_email: formData.email,
          contact_person_phone: formData.phone,
        },
        reference: "",
        comment: formData.comment,
        cartData: cartItemsWithCalculatedPrices,
        totalAmount: totalAmount,
        totalMVA: totalMVA,
        shippingCharges: totalShippingCost,
        totalDiscountAmount: totalFinalDicount,
        paymentMethod: type ? type : "vipps",
        couponDiscountCode: couponDiscountCode ? couponDiscountCode : null,
        couponDiscountAmount: couponDiscountAmount
          ? couponDiscountAmount
          : null,
      };

      if (type === "vipps") {
        // localStorage.setItem("orderPayload", JSON.stringify(payload));
        // if (token) {
        //   localStorage.setItem("accessToken", token);
        // }
        // if (customerId) {
        //   localStorage.setItem("accessToken", customerId);
        // }

        setIsOpen(true);
        handleCheckoutClick(totalAmount, orderReference);
      } else {
        // console.log("customerId", customerId);
        // payload.orderSessionId = localStorage.getItem("orderSessionId");
        // const data = await addToOrder(payload, token);
        // console.log("data", data);

        // if (data.status) {
        //   localStorage.removeItem("cart");
        //   localStorage.removeItem("accessToken");
        //   localStorage.removeItem("orderPayload");
        //   localStorage.removeItem("orderSessionId");
        window.location.href = `/bestillingsbekreftelse/${orderReference}`;
        // } else {
        //   setLoading(false);
        //   toast.dismiss();
        //   toast.error(data.message);
        // }
      }
    } catch (error) {
      setLoading(false);
      console.log("error for order", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = () => {
    setUrl(""); // Replace with tokenData.url
    setIsOpen(true);
  };

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  const handleCheckoutClick = async (totalAmount: any, orderReference: any) => {
    try {
      // Relay an initiate session request to Checkout API through the merchant's backend
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}vipps/create-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ totalAmount: totalAmount, orderReference, payment_type: 'checkout' }),
        }
      );

      const data = await response.json();
      console.log("data", data);

      if (data && data.checkoutFrontendUrl && data.token) {
        // Initialize VippsCheckout
        localStorage.setItem("orderSessionId", data.orderSessionId);
        if (typeof window !== "undefined" && (window as any).VippsCheckout) {
          (window as any).VippsCheckout({
            checkoutFrontendUrl: data.checkoutFrontendUrl,
            iFrameContainerId: "vipps-checkout-frame-container",
            language: "nb", // Norwegian language
            token: data.token,
          });
          setCheckoutInitialized(true);
        }
      }
      // window.location.href = `/bestillingsbekreftelse/${orderReference}`;
    } catch (error) {
      // Handle errors such as API failure or SDK not loaded
      console.error("Error initializing checkout:", error);
    }
  };

  const [discountCode, setDiscountCode] = useState("");
  const [couponDiscountAmount, setCouponDiscountAmount] = useState(0);
  const [couponDiscountCode, setCouponDiscountCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleApplyDiscount = async () => {
    // If a discount is already applied, remove it
    if (couponDiscountCode) {
      setDiscountCode("");
      setCouponDiscountCode("");
      setTotalAmount(totalAmount + couponDiscountAmount);
      setCouponDiscountAmount(0);
      setSuccess(false);
      setError("");
      return;
    }

    // Otherwise, apply the new discount
    if (!discountCode) {
      setError("Rabattkode kreves");
      return;
    }

    setError("");
    setSuccess(false);
    setCouponDiscountCode("");
    setCouponDiscountAmount(0);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}apply-discount`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ code: discountCode, total: totalAmount }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setCouponDiscountAmount(data.discount_amount);
        setCouponDiscountCode(discountCode);
        setTotalAmount(totalAmount - data.discount_amount);
        setSuccess(true);
      } else {
        setError(data.message || "Ugyldig rabattkode");
      }
    } catch (err) {
      setError("Noe gitt galt");
    }
  };

  // const handleDelete = async (cartItemId: string) => {
  //   setLoading(true);
  //   await removeFromCartAction.execute({ cartItemId });
  //   await loadCartItems();
  //   setLoading(false);
  // };

  const handleDelete = async (cartItemId: any) => {
    setLoading(true);
    if (session.status === "authenticated") {
      await removeFromCartAction.execute({ cartItemId });
    } else {
      let cartItems: any = JSON.parse(localStorage.getItem("cart") || "[]");
      cartItems = cartItems.filter((item: any) => item.product_id !== cartItemId);
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
    await loadCartItems();
    setLoading(false);
  };

  // const handleDecreaseQuantity = async (
  //   cartItemId: string,
  //   quantity: number
  // ) => {
  //   setLoading(true);
  //   await updateCartItemAction.execute({
  //     cartItemId,
  //     newQuantity: quantity,
  //   });
  //   await loadCartItems();
  //   setLoading(false);
  // };

  const handleDecreaseQuantity = async (
    cartItemId: string,
    quantity: number
  ) => {
    console.log("cartItemId", cartItemId);
    console.log("quantity", quantity);

    if (session.status === "authenticated") {
      await updateCartItemAction.execute({
        cartItemId,
        newQuantity: quantity,
      });
      await loadCartItems();
    } else {
      let cartItems: any = JSON.parse(localStorage.getItem("cart") || "[]");

      const existingItemIndex = cartItems.findIndex(
        (item: any) => item.product_id === cartItemId
      );

      if (existingItemIndex !== -1) {
        // if (cartItems[existingItemIndex].quantity > 1) {
        cartItems[existingItemIndex].quantity = quantity; // Decrease quantity by 1
        // } else {
        //   cartItems = cartItems.filter((item: any) => item.product_id !== cartItemId); // Remove item if quantity is 1
        // }
        localStorage.setItem("cart", JSON.stringify(cartItems));
        loadCartItems();
      }
    }
  };

  return (
    <>
      <section className="pt-0 pb-16">
        <form>
          <div className="container2 mx-auto px-4">
            {/*
            <h1 className="font-heading font-light text-5xl mb-10">
              Bestilling
            </h1>
            */}
            {/*-m-8 xl:-m-16 */}
            <div className="flex flex-wrap">
              <div className="w-full md:w-7/12 px-8 xl:px-16 py-8">
                <h6 className="mb-0 text-sm font-light">Leveringsmetode</h6>

                <div className="w-full px-0 pt-2 pb-4 border-b border-primary/10">
                  {/*DELIVERY */}
                  <div className="flex flex-wrap justify-between mb-2 bg-primary/10">
                    <div className="w-auto p-4 ">
                      <label className="relative flex items-center gap-4">
                        <input
                          className="custom-radio-1 opacity-0 absolute h-4 w-4"
                          type="radio"
                          name="field-radio"
                          defaultChecked
                        />
                        <span className="border-primary border-2 bg-primary w-4 h-4 flex justify-center items-center rounded-full">
                          <svg
                            className="fill-current"
                            xmlns="http://www.w3.org/2000/svg"
                            width={8}
                            height={8}
                            viewBox="0 0 8 8"
                            fill="none"
                          >
                            <circle cx={4} cy={4} r={4} fill="#FFFFFF" />
                          </svg>
                        </span>
                        <span>
                          <span className="mb-1 font-semibold block">
                            Levert
                          </span>
                          <span className="hidden text-sm text-gray-500 blockk">
                            Du vil få varene tilsendt
                          </span>
                        </span>
                      </label>
                    </div>
                    <div className="w-auto flex justify-center items-center">
                      <span className="text-primary px-4">
                        <LiaShippingFastSolid size={20} />
                      </span>
                    </div>
                  </div>
                  {/* PICKUP CLICK & COLLECT */}
                  {/*
                  <div className="flexx hidden flex-wrap justify-between mb-2 bg-primary/0">
                    <div className="w-auto p-4 ">
                      <label className="relative flex items-center gap-4">
                        <input
                          className="custom-radio-1 opacity-0 absolute h-4 w-4"
                          type="radio"
                          name="field-radio"
                          defaultChecked
                        />
                        <span className="border-primary border-2 bg-primary w-4 h-4 flex justify-center items-center rounded-full">
                          <svg
                            className="fill-current"
                            xmlns="http://www.w3.org/2000/svg"
                            width={8}
                            height={8}
                            viewBox="0 0 8 8"
                            fill="none"
                          >
                            <circle cx={4} cy={4} r={4} fill="#FFFFFF" />
                          </svg>
                        </span>
                        <span>
                          <span className="mb-1 font-semibold block">
                            Klikk og hent
                          </span>
                          <span className="text-sm text-gray-500 block">
                            Du vil få en varsling for når varene dine er klare
                            for henting
                          </span>
                        </span>
                      </label>
                    </div>
                    <div className="w-auto flex justify-center items-center">
                      <span className="text-primary px-4">
                        <FiShoppingBag size={20} />
                      </span>
                    </div>
                  </div>
                  */}
                  {/* */}
                </div>

                <h6 className="mt-4 text-sm font-light">Dine opplysninger</h6>
                <div className="flex flex-wrap -m-4 mb-2 border-b border-primary/10">
                  <div className="w-full md:w-1/2 p-4">
                    <div className="mb-6">
                      <label
                        htmlFor="input-02-1"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Navn
                      </label>
                      <input
                        id="input-02-1"
                        name="company_name"
                        type="text"
                        value={formData.company_name}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="Firmanavn AS"
                        required
                      />
                    </div>
                    <div className="mb-6">
                      <label
                        htmlFor="input-02-2"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Epostadresse
                      </label>
                      <input
                        id="input-02-2"
                        name="email"
                        type="text"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="ola.nordmann@firmanavn.no"
                        required
                      />
                    </div>
                    <div className="mb-6">
                      <label
                        htmlFor="input-02-2"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Leveringsadresse
                      </label>
                      <input
                        id="input-02-2"
                        name="street_name"
                        type="text"
                        value={formData.street_name}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="Storgata 34"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="input-02-3"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Postnr
                      </label>
                      <input
                        id="input-02-3"
                        name="zip_code"
                        type="text"
                        value={formData.zip_code}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="1020"
                        required
                      />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2 p-4">
                    <div className="mb-6">
                      <label
                        htmlFor="input-05-1"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Telefonnummer
                      </label>
                      <input
                        id="input-05-1"
                        name="phone"
                        type="text"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="99 88 77 66"
                        required
                      />
                      {phoneError && <p className="text-red-500 text-sm">{phoneError}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="input-06-1"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Poststed
                      </label>
                      <input
                        id="input-06-1"
                        name="city"
                        type="text"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        //placeholder="Storbyåsen"
                        required
                      />
                    </div>
                  </div>
                  <div className="w-full p-4">
                    {/*
                    <div>
                      <label
                        htmlFor="input-07-1"
                        className="mb-1.5 inline-block text-sm font-semibold"
                      >
                        Referanse
                      </label>
                      <input
                        id="input-07-1"
                        name="reference"
                        type="text"
                        value={formData.reference}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        placeholder=""
                      />
                    </div>
                    */}
                    <div className="pt-2">
                      <label
                        htmlFor="input-07-1"
                        className="mb-1.5 inline-block text-sm font-light"
                      >
                        Kommentar
                      </label>
                      <input
                        id="input-07-1"
                        name="comment"
                        type="text"
                        value={formData.comment}
                        onChange={handleInputChange}
                        className="py-3 px-4 w-full text-sm placeholder-gray-500 outline-none border border-gray-100 focus:border-gray-300 focus:ring focus:ring-gray-100 rounded-md transition duration-200"
                        placeholder=""
                      />
                    </div>
                  </div>
                </div>
                <h6 className="mt-4 text-sm font-light">Levering</h6>
                <div>
                  <div
                    className={`flex flex-row items-center p-2 mt-2 justify-between ${totalShippingCost > 0 ? "bg-primary/10" : "opacity-50"
                      }`}
                  >
                    <div className="relative pl-2 flex w-full gap-2 items-center">
                      <input
                        type="radio"
                        className="h-4 w-4 cursor-pointer appearance-none checked:bg-primary rounded-full border-2 border-primary checked:border-primary transition-all"
                        checked={totalShippingCost > 0}
                      //onChange={() => handleCheckboxChange("klarna")}
                      />

                      <div className="px-2">
                        <span className="mb-1 font-semibold block">
                          Standard frakt
                        </span>
                        <span className="text-sm text-gray-500 block">
                          Vi sender med Posten, du får tilsendt sporingsnummer
                          på epost
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-row w-auto items-center justify-end gap-2 px-2">
                      39,-
                    </div>
                  </div>

                  <div
                    className={`flex flex-row items-center p-2 mt-2 justify-between ${totalShippingCost === 0 ? "bg-primary/10" : "opacity-50"
                      }`}
                  >
                    <div className="flex pl-2 w-full gap-2 items-center">
                      <input
                        type="radio"
                        className="h-4 w-4 cursor-pointer appearance-none checked:bg-primary rounded-full border-2 border-primary checked:border-primary transition-all"
                        checked={totalShippingCost === 0}
                      //onChange={() => handleCheckboxChange("vipps")}
                      />
                      <div className="px-2">
                        <span className="mb-1 font-semibold block">
                          Gratis frakt for ordre over 499,-
                        </span>
                        <span className="text-sm text-gray-500 block">
                          Vi sender med Posten, du får tilsendt sporingsnummer
                          på epost
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-row w-auto items-center justify-end gap-2 px-2">
                      0,-
                    </div>
                  </div>
                </div>
                <h6 className="mt-4 text-sm font-light">Betalingsmetode</h6>

                <div>
                  <div>
                    <div
                      className={`flex flex-row items-center p-2 mt-2 justify-between ${selectedPayment === "klarna" ? "bg-primary/10" : ""
                        }`}
                    >
                      <div className="relative pl-2 flex w-full gap-2 items-center">
                        <input
                          type="radio"
                          className="h-4 w-4 cursor-pointer appearance-none checked:bg-primary rounded-full border-2 border-primary checked:border-primary transition-all"
                          checked={selectedPayment === "klarna"}
                          onChange={() => handleCheckboxChange("klarna")}
                        />

                        <button
                          type="button"
                          // onClick={handlePayment}
                          className="px-2 ml-2 py-3 bg-[#ffb3c7] text-white rounded-md"
                          disabled={true}
                        >
                          <Image
                            src={klarnalogo}
                            alt="Klarna"
                            height={40}
                            width={100}
                            className="h-6 px-2 object-contain"
                          />
                        </button>
                      </div>
                      <div className="flex flex-row w-auto items-center justify-end gap-2 px-2">
                        <Image
                          src="/assets/elements/logos/visa-logo.svg"
                          alt="Visa"
                          height={20}
                          width={40}
                          className="h-6 object-contain"
                        />
                        <Image
                          src="/assets/elements/logos/mastercard-logo.svg"
                          alt="Mastercard"
                          height={20}
                          width={40}
                          className="h-6 object-contain"
                        />
                      </div>
                    </div>

                    <div
                      className={`flex flex-row items-center p-2 mt-2 justify-between ${selectedPayment === "vipps" ? "bg-primary/10" : ""
                        }`}
                    >
                      <div className="flex pl-2 w-full gap-2 items-center">
                        <input
                          type="radio"
                          className="h-4 w-4 cursor-pointer appearance-none checked:bg-primary rounded-full border-2 border-primary checked:border-primary transition-all"
                          checked={selectedPayment === "vipps"}
                          onChange={() => handleCheckboxChange("vipps")}
                        />
                        <button
                          type="button"
                          className="px-2 ml-2 py-3 bg-[#fe6b39] text-white rounded-lg"
                          disabled={selectedPayment !== "vipps"}
                        >
                          <Image
                            src={vippslogo}
                            alt="Vipps"
                            height={40}
                            width={100}
                            className="h-6 object-contain"
                          />
                        </button>
                      </div>
                      <div className="flex flex-row w-auto items-center justify-end gap-2 px-2">
                        <Image
                          src="/assets/elements/logos/visa-logo.svg"
                          alt="Visa"
                          height={20}
                          width={40}
                          className="h-6 object-contain"
                        />
                        <Image
                          src="/assets/elements/logos/mastercard-logo.svg"
                          alt="Mastercard"
                          height={20}
                          width={40}
                          className="h-6 object-contain"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pt-6" id="klarna-container"></div>
                  <button
                    // type="submit"
                    type="button"
                    onClick={handlePaymentConfirm}
                    className="py-3 px-7 mt-10 w-full text-sm text-white font-semibold bg-primary hover:bg-primary/75 focus:bg-primary/75 focus:ring-4 focus:ring-gray-200 rounded-4xl transition duration-300"
                  >
                    Betal
                  </button>
                </div>

                <div className="hidden flexx flex-wrap justify-between -m-4 mb-2">
                  <div className="w-auto p-4">
                    <label className="relative flex items-center gap-4">
                      <input
                        className="custom-radio-1 opacity-0 absolute h-4 w-4"
                        type="radio"
                        name="field-radio"
                      />
                      <span className="border border-gray-500 bg-gray-50 w-4 h-4 flex justify-center items-center rounded-full">
                        <svg
                          className="fill-current hidden"
                          xmlns="http://www.w3.org/2000/svg"
                          width={8}
                          height={8}
                          viewBox="0 0 8 8"
                          fill="none"
                        >
                          <circle cx={4} cy={4} r={4} fill="#1E2238" />
                        </svg>
                      </span>
                      <span>
                        <span className="mb-1 font-semibold block">
                          Kortbetaling
                        </span>
                        <span className="text-sm text-gray-500 block">
                          Du kan betale med firmakort
                        </span>
                      </span>
                    </label>
                  </div>
                  <div className="w-auto p-4">
                    <span className="font-semibold">45,-</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-5/12 p-8 xl:p-10 bg-background">
                <h6 className="mb-4 text-lg font-semibold">Produktsoversikt</h6>
                <div className="pb-6 border-b border-none border-gray-300">
                  {carts.map((item, i) => {
                    // const discount = getCustomerGroupDiscount(
                    //   customerGroups,
                    //   item.product.product_id,
                    //   item.product.category_id
                    // );

                    // const {
                    //   finalNormalPrice,
                    //   finalSpecialPrice,
                    //   shouldShowSpecialPrice,
                    //   finalDiscount,
                    // } = calculateProductPrice({
                    //   price: item.product.price_inc_vat,
                    //   vatrate: item.product.vatrate_percent,
                    //   isVAT: false,
                    //   specialPrice: item.product.special_price,
                    //   customerGroupDiscount: discount ?? 0,
                    // });

                    // New

                    var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
                    var finalNormalPrice: number = 0;
                    var finalSpecialPrice: number = 0;

                    const productData = item.product;

                    // if (
                    //   productData.pricelist.length > 0 &&
                    //   productData.has_pricelist
                    // ) {
                    //   var { discountedPrice, discount, customer_group_name } =
                    //     calculateProductPriceByShowPrice({
                    //       productData,
                    //       customerGroups,
                    //       priceIncVat: productData.price_inc_vat,
                    //       isVAT: false,
                    //     });

                    //   if (customer_group_name === "") {
                    //     var discount: any = getCustomerGroupDiscount(
                    //       customerGroups,
                    //       productData.product_id,
                    //       productData.category_id
                    //     );

                    //     var {
                    //       finalNormalPrice,
                    //       finalSpecialPrice,
                    //       shouldShowSpecialPrice,
                    //       finalDiscount,
                    //     } = calculateProductPrice({
                    //       price: productData.price_inc_vat,
                    //       vatrate: productData.vatrate_percent,
                    //       isVAT: false,
                    //       specialPrice: productData.special_price,
                    //       customerGroupDiscount: discount ?? 0,
                    //     });
                    //   }
                    // } else {
                    var discount: any = getCustomerGroupDiscount(
                      customerGroups,
                      productData.product_id,
                      productData.category_id
                    );

                    var {
                      finalNormalPrice,
                      finalSpecialPrice,
                      shouldShowSpecialPrice,
                      finalDiscount,
                    } = calculateProductPrice({
                      price: productData.price_inc_vat,
                      vatrate: productData.vatrate_percent,
                      isVAT: true,
                      specialPrice: productData.special_price,
                      customerGroupDiscount: discount ?? 0,
                    });
                    // }
                    // New

                    const isOutOfStock =
                      !item.product.available_stock ||
                      (item.product.available_stock &&
                        item.quantity > item.product.available_stock);

                    return (
                      <div key={i} className={`flex flex-wrap -m-2 mb-2 ${isOutOfStock && 'disabledProduct'}`}>
                        <div className="w-full md:w-3/4 p-2">
                          <div className="flex flex-wrap -m-2">
                            <div className="w-auto p-2">
                              <img
                                className="w-24 h-24 object-contain aspect-square rounded-lg"
                                src={
                                  item.product?.product_image
                                    ? item.product?.product_image
                                    : "/assets/placeholder/gray-400-square.png"
                                }
                                alt={item.product?.product_name}
                              />
                            </div>
                            <div className="flex-1 p-2">
                              <p className="mb-1.5 product-name">
                                {item.product?.product_name}
                              </p>
                              {/* <p className="mb-1.5">200ML</p> */}
                              <p className="text-gray-500 product-quantity">
                                Antall: {item.quantity}
                              </p>
                              {isOutOfStock && (
                                <div key={i} className="flex flex-wrap -m-2 mt-1 ">
                                  <div className="w-full md:w-3/4 p-2">
                                    <div className="flex flex-wrap -m-2">
                                      <div className="w-auto p-2">
                                        <span className="text-red-500">
                                          {" "}
                                          {item.product.available_stock === 0 ? 'ikke på lager' : `Kun ${item.product.available_stock} på lager`}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col h-auto justify-between md:w-1/4 p-2 w-full">
                          {/* {
                            productData.pricelist.length > 0 &&
                              productData.has_pricelist ? (
                              customer_group_name === "" ? (
                                <p className="flex justify-end font-semibold ">
                                  kr{" "}
                                  {formatNumber(
                                    item.quantity *
                                    (shouldShowSpecialPrice
                                      ? finalSpecialPrice
                                      : finalNormalPrice)
                                  )}
                                  ,-
                                </p>
                              ) : (
                                <p className="text-lg font-semibold text-center">
                                  kr{" "}
                                  {formatNumber(item.quantity * discountedPrice)}
                                  ,-
                                </p>
                              )
                            ) :
                            ( */}
                          <p className="flex justify-end font-semibold">
                            kr{" "}
                            {formatNumber(
                              item.quantity *
                              (shouldShowSpecialPrice
                                ? finalSpecialPrice
                                : finalNormalPrice)
                            )}
                            ,-
                          </p>
                          {isOutOfStock && (
                            <div className="w-full md:w-4/4 text-end ">
                              <button type="button" className="text-red-500" onClick={() => item.product.available_stock === 0 ? handleDelete(item._id ? item._id : item.product_id) : handleDecreaseQuantity(
                                item._id ? item._id : item.product_id,
                                item.product.available_stock
                              )}>{item.product.available_stock === 0 ? <BiTrash size={24} /> : <BiRefresh size={24} />}</button>
                            </div>
                          )}
                          {/* )} */}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="hidden pt-2 pb-2 border-b border-none border-gray-300">
                  <h6 className="hidden mb-2 text-lg font-semibold">
                    Rabattkode
                  </h6>
                  <div className="flex flex-wrap items-center -m-2 mb-0.5">
                    <div className="w-full lg:flex-1 p-2">
                      <input
                        type="text"
                        name="rabattkode"
                        className="py-3 px-4 w-full text-sm placeholder-gray-400 bg-white outline-none border border-gray-100 rounded-none transition duration-200"
                        placeholder="Rabattkode (valgfritt)"
                      />
                    </div>
                    <div className="w-full lg:w-auto p-2">
                      <button className="py-3 px-7 w-full text-sm font-semibold bg-primary text-white hover:bg-primary/90 rounded-none transition duration-300">
                        Løs inn
                      </button>
                    </div>
                  </div>
                </div>

                {/* THIS IS FOR DISCOUNT CODES */}

                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Skriv inn rabattkode"
                      className="border p-2 rounded w-full"
                    />
                    <button
                      type="button"
                      onClick={handleApplyDiscount}
                      style={{ height: "40px" }}
                      className={`px-4 py-2 rounded whitespace-nowrap ${couponDiscountCode ? "bg-gray-500" : "bg-primary"
                        } text-white`}
                    >
                      {couponDiscountCode ? "Fjern" : "Legg til"}
                    </button>
                  </div>

                  {error && <p className="text-red-500 text-sm">{error}</p>}
                  {/* {success && (
                    <div className="flex justify-between bg-green-100 p-2 rounded">
                      <span className="text-secondary">Discount Applied</span>
                      <span className="font-semibold text-secondary">
                        - {couponDiscountAmount} kr
                      </span>
                    </div>
                  )} */}
                </div>

                <div className="py-2 border-b border-none border-gray-300">
                  <div className="flex flex-wrap justify-between -m-2">
                    <div className="w-auto p-2">
                      <span className="text-gray-500">Delsum</span>
                    </div>
                    <div className="w-auto p-2">
                      <span className="font-semibold">
                        {formatNumber(subTotalAmount)} kr
                      </span>
                    </div>
                  </div>

                  {/* {totalFinalDicount > 0 && (
                    <div className="flex flex-wrap justify-between -m-2">
                      <div className="w-auto p-2">
                        <span className="text-gray-500">Rabatt</span>
                      </div>
                      <div className="w-auto p-2">
                        <span className="font-semibold">
                          - kr {formatNumber(totalFinalDicount)}
                        </span>
                      </div>
                    </div>
                  )} */}

                  {/*
                  <div className="flex flex-wrap justify-between -m-2">
                    <div className="w-auto p-2">
                      <span className="text-gray-500">MVA</span>
                    </div>
                    <div className="w-auto p-2">
                      <span className="font-semibold text-gray-500">
                        kr {formatNumber(totalMVA)},-
                      </span>
                    </div>
                  </div>
                  */}
                  <div className="flex flex-wrap justify-between -m-2">
                    <div className="w-auto p-2">
                      <span className="text-gray-500">Frakt</span>
                    </div>
                    <div className="w-auto p-2">
                      <span className="font-semibold text-gray-500">
                        {formatNumber(totalShippingCost)} kr
                      </span>
                    </div>
                  </div>

                  {success && couponDiscountCode && (
                    <div className="flex flex-wrap justify-between -m-2">
                      <div className="w-auto p-2">
                        <span className="text-secondary">
                          Rabatt brukt &nbsp;({couponDiscountCode})
                        </span>
                      </div>
                      <div className="w-auto p-2">
                        <span className="font-semibold text-secondary">
                          - {formatNumber(couponDiscountAmount)} kr
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="pt-2.5 mb-9">
                  <div className="flex flex-wrap items-center justify-between -m-2">
                    <div className="w-auto p-2">
                      <p className="font-semibold">Total sum</p>
                    </div>
                    <div className="w-auto p-2">
                      <p className="text-2xl font-semibold">
                        {formatNumber(totalAmount)} kr
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 pt-2">Hvorav 25% MVA.</p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </section>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-4/5 max-h-screen overflow-scroll">
            <section id="vipps-checkout-frame-container">
              {/* The iFrame will be embedded here */}
            </section>
            <button
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
              onClick={handleCloseModal}
            >
              Lukk
            </button>
          </div>
        </div>
      )}
      {loading && (
        <div className="loaderContainer">
          <div className="loader"></div>
        </div>
      )}
    </>
  );
};

export default Bestilling;
