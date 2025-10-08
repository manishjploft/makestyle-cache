"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useServerAction } from "zsa-react";
import { addToCart } from "@/features/cart/cart.action";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useProductDetailStore from "@/app/produkt/[...slug]/store";
import { PiMinus, PiPlus } from "react-icons/pi";
import Link from "next/link";
import {
  calculateProductPrice,
  calculateProductPriceByShowPrice,
  getCustomerGroupDiscount,
} from "@/utils/price.util";
import { fetchSetting } from "@/features/setting/setting.action";
import { fetchUserDetails } from "@/features/customer/customer.action";
import Script from "@/node_modules/next/script";
import { vippslogo } from "@/utils/constants";
import { addToOrder, addToOrderFirst } from "@/features/order/order.action";
import useCartModalStore from "@/utils/cartModal.store";

export default function AddToCartButton({
  cart,
  product,
  customerGroups,
}: any) {
  const session = useSession();
  const router = useRouter();
  const { isPending, execute, data } = useServerAction(addToCart);
  const { openCartModal } = useCartModalStore();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [checkoutInitialized, setCheckoutInitialized] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const selectedVariant = useProductDetailStore(
    (state) => state.selectedVariant
  );
  const productData = product;
  product = selectedVariant ? selectedVariant : product;

  const stock = product.available_stock || 0;
  //console.log(product.product_name, cart?.quantity);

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



  const isOutOfStock = !!(
    stock === 0 ||
    (stock && stock <= (cart?.quantity ?? 0))
  );

  const handleAddToCart = async () => {
    if (session.status === "authenticated") {
      if (cart?.quantity + quantity > stock) {
        toast.error("Product out of stock!");
        return;
      }
      if (!product.available_stock || product.available_stock === 0) {
        return;
      } else {

        const [data, err] = await execute({
          productId: product.product_id,
          quantity,
        });
        toast.dismiss();
        if (data?.status === "200") {
          // toast.success("Produktet er lagt til i handlekurven!");
          openCartModal(); // Open the cart modal after successful add to cart
        } else {
          toast.error(data?.msg);
        }
      }
    } else {
      // // Redirect to login page if the user is not authenticated
      // router.push("/logg-inn");

      // Handle localStorage cart when user is not logged in
      const cartItems: any = JSON.parse(localStorage.getItem("cart") || "[]");

      const existingItemIndex = cartItems.findIndex(
        (item: any) => item.product_id === product.product_id
      );

      if (existingItemIndex !== -1) {
        if (quantity <= product.available_stock) {
          cartItems[existingItemIndex].quantity = quantity;
        } else {
          toast.dismiss();
          toast.error(`Produktlager kun ${product.available_stock} tilgjengelige`);
          return;
        }
        // cartItems[existingItemIndex].quantity += quantity;
      } else {

        if (quantity <= product.available_stock) {
          cartItems.push({
            product_id: product.product_id,
            quantity: quantity,
            product: product,
          });
        } else {
          toast.dismiss();
          toast.error(`Produktlager kun ${product.available_stock} tilgjengelige`);
          return;
        }

      }

      localStorage.setItem("cart", JSON.stringify(cartItems));
      // toast.success("Produktet er lagt til i handlekurven!");
      openCartModal(); // Open the cart modal after successful add to cart
    }
  };

  const handleIncrease = () => setQuantity((prev) => prev + 1);

  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleInputChange = (e: any) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      setQuantity(value);
    } else if (e.target.value === "") {
      setQuantity(1);
    }
  };

  // Handle Stock Reminder
  const handleStockReminder = async () => {
    if (!session?.data?.user?.id) {
      toast.dismiss();
      toast.error("Please login.");
      return;
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}cart/stock-reminder/${product.product_id}/${session?.data?.user?.id}`,
        {
          method: "get",
        }
      );

      if (response.ok) {
        toast.success("Produktpåminnelse opprettet!");
      } else {
        toast.error("Noe gikk galt");
      }
    } catch (error: any) {
      toast.error(error.response.message);
      console.error(error);
    }
  };

  const handleAddToCartWithVipps = async () => {
    try {
      if (session.status === "authenticated") {
        // if (quantity > stock) {
        //   toast.error("Product out of stock!");
        //   return;
        // }
        setLoading(true);
        const [data, err] = await execute({
          productId: product.product_id,
          quantity,
        });
        toast.dismiss();
        if (data?.status === "200") {
          handleCheckout();
        } else {
          setLoading(false);
          toast.error(data?.msg);
        }
      } else {
        setLoading(false);
        // Redirect to login page if the user is not authenticated
        router.push("/logg-inn");
      }
    } catch (error) {
      setLoading(false);
    } finally {
      // setLoading(false);
    }
  };

  const handleCheckout = async () => {
    try {
      setLoading(true);
      if (session.status === "authenticated") {
        const fetchedUser = await fetchUserDetails();

        const cartItemsWithCalculatedPrices =
          await getCartItemsWithCalculatedPrices(product, customerGroups);

        const totalCalculation: any = await loadCartItems();

        const payload: any = {
          delivery_address: {
            address: fetchedUser?.address,
            zip: fetchedUser?.zip,
            city: fetchedUser?.city,
          },
          contact_person: {
            contact_person_name: fetchedUser?.customer_name,
            contact_person_email: fetchedUser?.email,
            contact_person_phone: fetchedUser?.phone,
          },
          reference: "",
          comment: "",
          cartData: cartItemsWithCalculatedPrices,
          totalAmount: totalCalculation.totalAmount,
          totalMVA: totalCalculation.totalMVA,
          shippingCharges: totalCalculation.shippingCost,
          totalDiscountAmount: totalCalculation.totalDiscount,
          paymentMethod: 'vipps',
          vipps_order_type: 'express'
        };

        // localStorage.setItem("orderPayload", JSON.stringify(payload));
        // alert("done")
        // Step 1: Get Access Token from Vipps API
        // const tokenResponse = await fetch("/api/vippsToken", {
        //   method: "POST",
        //   headers: {
        //     "Content-Type": "application/json",
        //   },
        //   body: JSON.stringify({ totalAmount: totalCalculation.totalAmount })
        // });

        // if (!tokenResponse.ok) {
        //   throw new Error("Failed to get access token");
        // }

        // const tokenData = await tokenResponse.json();
        // if (tokenData) {
        //   router.push(tokenData.url);
        // } else {
        //   toast.error('something went wrong');
        // }
        // console.log("tokenData.url", tokenData.url);
        const dataFirst = await addToOrderFirst(payload, '');
        const data = await addToOrder(payload, '');
        if (data.status) {
          const orderReference = data.data.reference_order_number;

          setIsOpen(true);
          handleCheckoutClick(totalCalculation.totalAmount, orderReference);
          // localStorage.setItem("order_number", data.data.order_number);
          // setReferenceOrderNumber(data.data.reference_order_number);
        } else {
          toast.error(data.message);
          return;
        }

      } else {
        router.push("/logg-inn");
      }
    } catch (error) {
      setLoading(false);
      console.log("error for order", error);
    } finally {
      setLoading(false);

    }
  };

  const getCartItemsWithCalculatedPrices = async (
    product: any,
    customerGroups: any
  ) => {
    // New
    var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
    var finalNormalPrice: number = 0;
    var finalSpecialPrice: number = 0;
    var price: number = 0;
    var finalDiscount: number = 0;
    var totalMVA: number = 0;

    var PriceWithVat = 0;
    const productData = product;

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

    //   PriceWithVat = discountedPriceWithVat;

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

    //     PriceWithVat = finalPriceInVat;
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

    PriceWithVat = finalPriceInVat;
    // }

    // New

    // Return the transformed item with the necessary fields

    // if (productData.pricelist.length > 0 && productData.has_pricelist) {
    //   if (customer_group_name === "") {
    //     return [
    //       {
    //         product_id: productData.product_id,
    //         product_name: productData.product_name,
    //         quantity: quantity,
    //         vatrate_percent: productData.vatrate_percent,
    //         price_inc_vat: PriceWithVat,
    //         finalNormalPrice,
    //         finalSpecialPrice: shouldShowSpecialPrice
    //           ? finalSpecialPrice
    //           : finalNormalPrice,
    //         finalDiscount,
    //       },
    //     ];
    //   } else {
    //     return [
    //       {
    //         product_id: productData.product_id,
    //         product_name: productData.product_name,
    //         quantity: quantity,
    //         vatrate_percent: productData.vatrate_percent,
    //         price_inc_vat: PriceWithVat,
    //         finalNormalPrice: discountedPrice,
    //         finalSpecialPrice: discountedPrice,
    //         finalDiscount: discount - discountedPrice,
    //       },
    //     ];
    //   }
    // } else {
    return [
      {
        product_id: productData.product_id,
        product_name: productData.product_name,
        quantity: quantity,
        vatrate_percent: productData.vatrate_percent,
        price_inc_vat: PriceWithVat,
        finalNormalPrice,
        finalSpecialPrice: shouldShowSpecialPrice
          ? finalSpecialPrice
          : finalNormalPrice,
        finalDiscount,
      },
    ];
    // }
  };

  const loadCartItems = async () => {
    try {
      const fetchedSetting: any = await fetchSetting();
      // setSetting(fetchedSetting);

      // const fetchedCarts = await fetchCartItems();
      // setCarts(fetchedCarts);

      let total: any = 0;
      let subTotal = 0;
      let totalDiscount = 0;
      let totalMVA = 0;

      // Process each cart item
      // fetchedCarts.forEach((item: any) => {

      var shouldShowSpecialPrice: boolean = false; // Initialize with a default value
      var finalNormalPrice: number = 0;
      var finalSpecialPrice: number = 0;
      var price: number = 0;
      var finalPriceInVat: number = 0;

      const productData = product;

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
      //       quantity *
      //       (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice);
      //     subTotal += quantity * price;
      //     totalDiscount +=
      //       (price -
      //         (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice)) *
      //       quantity;
      //     totalMVA +=
      //       quantity *
      //       (finalPriceInVat -
      //         (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice));
      //   } else {
      //     total += quantity * discountedPrice;
      //     subTotal += quantity * (discount === 0 ? discountedPrice : discount);
      //     totalDiscount +=
      //       ((discount === 0 ? discountedPrice : discount) - discountedPrice) *
      //       quantity;
      //     totalMVA += quantity * (discountedPriceWithVat - discountedPrice);
      //   }
      // } else {
      total +=
        quantity *
        (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice);
      subTotal += quantity * price;
      totalDiscount +=
        (price -
          (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice)) *
        quantity;
      totalMVA +=
        quantity *
        (finalPriceInVat -
          (shouldShowSpecialPrice ? finalSpecialPrice : finalNormalPrice));
      // }

      // });

      let shippingCost = 0;
      let totalAmount = 0;

      if (total < fetchedSetting.free_shipping_above) {
        const shipping_cost_percentage = fetchedSetting.shipping_cost;
        const shipping_cost = shipping_cost_percentage; // Calculate the shipping cost based on the percentage

        const newTotalAmount = parseFloat(total) + parseFloat(shipping_cost); // Add the shipping cost to the total

        shippingCost = shipping_cost;
        totalAmount = newTotalAmount + totalMVA; // Set the new total amount with the shipping cost added
      } else {
        shippingCost = 0;
        totalAmount = total + totalMVA;
      }

      // Set the calculated total amount

      return {
        shippingCost,
        totalAmount,
        subTotal,
        totalDiscount,
        totalMVA,
      };
      // setSubTotalAmount(subTotal);
      // setTotalFinalDiscount(totalDiscount);
      // setTotalMVA(totalMVA);
    } catch (error) {
      console.error("Error fetching cart items:", error);
    } finally {
      setLoading(false);
    }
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
          body: JSON.stringify({ totalAmount: totalAmount, orderReference, payment_type: 'express' }),
        }
      );

      const data = await response.json();
      console.log("data", data);

      if (data && data.checkoutFrontendUrl && data.token) {
        // Initialize VippsCheckout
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
    } catch (error) {
      // Handle errors such as API failure or SDK not loaded
      console.error("Error initializing checkout:", error);
    }
  };

  const handleCloseModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* <Script
        src="https://checkout.vipps.no/vippsCheckoutSDK.js"
        strategy="beforeInteractive" // Load script before page interactss
      /> */}
      {loading && (
        <div className="loaderContainer">
          <div className="loader"></div>
        </div>
      )}
      <>
        {isOutOfStock ? (
          <>
            <div className="flex flex-row justify-between gap-6 items-start bg-tertiary p-4 rounded-none">
              <div className="flex flex-col">
                <p className="text-black text-lg font-base mb-0">
                  Varen er dessverre ikke på lager.
                </p>
                <p className="text-black text-sm font-base mb-0">
                  Registrere deg for å få beskjed når det er tilgjengelig igjen.
                </p>
              </div>
              <button
                onClick={handleStockReminder}
                className="bg-primary whitespace-nowrap rounded-none hover:bg-secondary focus:ring-4 focus:ring-gray-200 text-white font-semibold h-14 w-full max-w-48 px-7 py-4 flex items-center justify-center gap-2 transition duration-200"
              >
                <span>Gi meg beskjed</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col xs:flex-row gap-6 items-start xs:items-center">
              <div className="flex flex-row justify-center select-none items-center my-4 gap-2">
                <div
                  onClick={handleDecrease}
                  className={`rounded-none p-3 bg-background text-black border-gray-200 ${quantity === 1
                    ? "cursor-not-allowed"
                    : "cursor-pointer hover:bg-primary hover:text-white"
                    }`}
                >
                  <PiMinus size={18} />
                </div>
                <p className="inline-flex text-black items-center px-2 text-3xl font-light">
                  {quantity}
                </p>
                <div
                  onClick={handleIncrease}
                  className="rounded-none p-3 bg-background hover:bg-primary hover:text-white text-black border-gray-200 cursor-pointer"
                >
                  <PiPlus size={18} />
                </div>
              </div>
            </div>
            <div className="flex flex-col xs:flex-row gap-6 items-start xs:items-center mt-8">
              <div
                onClick={handleAddToCart}
                className="bg-primary whitespace-nowrap text-sm sm:text-base max-w-xl rounded-none hover:bg-primary/90 focus:ring-4 focus:ring-gray-200 text-white font-semibold h-14 w-full px-6 py-4 flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={25}
                  height={24}
                  viewBox="0 0 25 24"
                  fill="none"
                >
                  <path
                    d="M21.6479 16H7.64795C7.38273 16 7.12838 15.8946 6.94084 15.7071C6.75331 15.5196 6.64795 15.2652 6.64795 15C6.64795 14.7348 6.75331 14.4804 6.94084 14.2929C7.12838 14.1054 7.38273 14 7.64795 14H18.0879C18.7566 14 19.4061 13.7767 19.9333 13.3654C20.4605 12.9542 20.8352 12.3786 20.9979 11.73L22.6479 5.24C22.6854 5.09241 22.6887 4.93821 22.6575 4.78917C22.6263 4.64013 22.5614 4.50018 22.4679 4.38C22.3707 4.25673 22.2458 4.1581 22.1033 4.09208C21.9609 4.02606 21.8049 3.99452 21.6479 4H7.40795C7.20164 3.41645 6.81988 2.911 6.31501 2.55294C5.81015 2.19488 5.20689 2.00174 4.58795 2H3.64795C3.38273 2 3.12838 2.10536 2.94084 2.29289C2.75331 2.48043 2.64795 2.73478 2.64795 3C2.64795 3.26522 2.75331 3.51957 2.94084 3.70711C3.12838 3.89464 3.38273 4 3.64795 4H4.58795C4.81638 3.99334 5.04021 4.06513 5.22215 4.20341C5.4041 4.34169 5.5332 4.53812 5.58795 4.76L5.64795 5.24L7.37795 12C6.5823 12.0358 5.83346 12.3862 5.29617 12.9741C4.75888 13.5621 4.47714 14.3394 4.51295 15.135C4.54875 15.9306 4.89916 16.6795 5.48709 17.2168C6.07501 17.7541 6.8523 18.0358 7.64795 18H7.82795C7.66348 18.4531 7.61064 18.9392 7.67388 19.4171C7.73712 19.895 7.9146 20.3506 8.19127 20.7454C8.46794 21.1401 8.83566 21.4624 9.2633 21.6849C9.69094 21.9074 10.1659 22.0235 10.6479 22.0235C11.13 22.0235 11.605 21.9074 12.0326 21.6849C12.4602 21.4624 12.828 21.1401 13.1046 20.7454C13.3813 20.3506 13.5588 19.895 13.622 19.4171C13.6853 18.9392 13.6324 18.4531 13.4679 18H15.8279C15.6635 18.4531 15.6106 18.9392 15.6739 19.4171C15.7371 19.895 15.9146 20.3506 16.1913 20.7454C16.4679 21.1401 16.8357 21.4624 17.2633 21.6849C17.6909 21.9074 18.1659 22.0235 18.6479 22.0235C19.13 22.0235 19.605 21.9074 20.0326 21.6849C20.4602 21.4624 20.828 21.1401 21.1046 20.7454C21.3813 20.3506 21.5588 19.895 21.622 19.4171C21.6853 18.9392 21.6324 18.4531 21.4679 18H21.6479C21.9132 18 22.1675 17.8946 22.3551 17.7071C22.5426 17.5196 22.6479 17.2652 22.6479 17C22.6479 16.7348 22.5426 16.4804 22.3551 16.2929C22.1675 16.1054 21.9132 16 21.6479 16ZM20.3679 6L19.0579 11.24C19.0032 11.4619 18.8741 11.6583 18.6922 11.7966C18.5102 11.9349 18.2864 12.0067 18.0579 12H9.42795L7.92795 6H20.3679ZM10.6479 20C10.4502 20 10.2568 19.9414 10.0924 19.8315C9.92793 19.7216 9.79976 19.5654 9.72407 19.3827C9.64838 19.2 9.62858 18.9989 9.66716 18.8049C9.70575 18.6109 9.80099 18.4327 9.94084 18.2929C10.0807 18.153 10.2589 18.0578 10.4529 18.0192C10.6468 17.9806 10.8479 18.0004 11.0306 18.0761C11.2134 18.1518 11.3695 18.28 11.4794 18.4444C11.5893 18.6089 11.6479 18.8022 11.6479 19C11.6479 19.2652 11.5426 19.5196 11.3551 19.7071C11.1675 19.8946 10.9132 20 10.6479 20ZM18.6479 20C18.4502 20 18.2568 19.9414 18.0924 19.8315C17.9279 19.7216 17.7998 19.5654 17.7241 19.3827C17.6484 19.2 17.6286 18.9989 17.6672 18.8049C17.7057 18.6109 17.801 18.4327 17.9408 18.2929C18.0807 18.153 18.2589 18.0578 18.4529 18.0192C18.6468 17.9806 18.8479 18.0004 19.0306 18.0761C19.2134 18.1518 19.3695 18.28 19.4794 18.4444C19.5893 18.6089 19.6479 18.8022 19.6479 19C19.6479 19.2652 19.5426 19.5196 19.3551 19.7071C19.1675 19.8946 18.9132 20 18.6479 20Z"
                    fill="#F0FDF4"
                  />
                </svg>
                <span>Legg til i handlekurv</span>
              </div>

              {/* <div
                style={{ background: "#FE6B39" }}
                onClick={handleAddToCartWithVipps}
                className="whitespace-nowrap text-sm sm:text-base max-w-xl rounded-none text-white font-semibold h-14 w-full px-6 py-4 flex items-center justify-center gap-2 transition duration-200 cursor-pointer"
              >
                <img src={vippslogo} alt="Vipps" className="pt-1" />
                <span>Hurtigkasse</span>
              </div> */}
            </div>
          </>
        )}
      </>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-4/5 max-h-screen overflow-scroll">
            <section id="vipps-checkout-frame-container">
              {/* The iFrame will be embedded here */}
            </section>
            <button
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded"
              onClick={handleCloseModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
