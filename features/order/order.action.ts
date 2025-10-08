"use server";
import { revalidateTag } from "next/cache";
import { getUserInfo } from "../auth/actions/session.action";

import orderService from "./order.service";
import cartRepository from "./cart.repository";

export async function fetchOrders() {
  try {
    const user = await getUserInfo();

    if (!user || !user.id) {
      console.log("No user or invalid user ID.");
      return [];
    }

    const orderData = await orderService.getItems(user.accessToken);

    if (!orderData) {
      console.log("Order data is empty or null.");
      return [];
    }

    return orderData;
  } catch (error) {
    console.error("Error fetching Order:", error);
    return [];
  }
}

export async function fetchOrderDetail(orderNo: string) {
  try {
    // const user = await getUserInfo();

    // if (!user || !user.id) {
    //   console.log("No user or invalid user ID.");
    //   return {};
    // }

    const orderData = await orderService.getItemDetail(
      orderNo
    );
    if (!orderData) {
      console.log("Order data is empty or null.");
      return {};
    }
    return orderData;
  } catch (error) {
    console.error("Error fetching Order:", error);
    return error;
  }
}

export async function fetchOrderReferenceDetail(orderNo: string) {
  try {
    const user = await getUserInfo();

    // if (!user || !user.id) {
    //   console.log("No user or invalid user ID.");
    //   return {};
    // }

    const orderData = await orderService.getItemReferenceDetail(
      orderNo
    );
    console.log("orderDataorderData", orderData);
    
    if (!orderData) {
      console.log("Order data is empty or null.");
      return {};
    }
    return orderData;
  } catch (error) {
    console.error("Error fetching Order:", error);
    return error;
  }
}

export async function addToOrder(payload: any, customerId: any) {
  try {
    const user = await getUserInfo();
    // console.log("User Info:", user);

    // if (!user || !user.id) {
    //   console.log("No user or invalid user ID.");
    //   return [];
    // }
    if (!user || !user.id) {
      payload.is_guest = true;
    }
    
    const accessToken = customerId || user.accessToken;
    console.log("payload", payload);
    
    // console.log("Fetching cart for User ID:", user.id);
    const data = await orderService.addItem(accessToken, payload);
    revalidateTag(cartRepository.queryTags.getTotalItems);
    return data.data;
  } catch (error: any) {
    console.error("Error fetching order:", error.response);
    return error.response.data;
  }
}

export async function addToOrderFirst(payload: any, customerId: any) {
  try {
    const user = await getUserInfo();
    // console.log("User Info:", user);

    // if (!user || !user.id) {
    //   console.log("No user or invalid user ID.");
    //   return [];
    // }
    if (!user || !user.id) {
      payload.is_guest = true;
    }
    
    const accessToken = customerId || user.accessToken;
    console.log("payload", payload);
    
    // console.log("Fetching cart for User ID:", user.id);
    const data = await orderService.addItemFirst(accessToken, payload);
    // revalidateTag(cartRepository.queryTags.getTotalItems);
    return data.data;
  } catch (error: any) {
    // console.error("Error fetching cart:", error.response);
    return error.response.data;
  }
}
