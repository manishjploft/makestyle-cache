export async function POST(req: Request) {
  try {
    const body = await req.json(); // Parse JSON body
    const { totalAmount } = body;
    const response = await fetch("https://apitest.vipps.no/accesstoken/get", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        client_id: process.env.VIPPS_CLIENT_ID || "",
        client_secret: process.env.VIPPS_CLIENT_SECRET || "",
        "Ocp-Apim-Subscription-Key": process.env.VIPPS_SUBSCRIPTION_KEY || "",
        "Merchant-Serial-Number": process.env.VIPPS_MERCHANT_SERIAL_NUMBER || "",
      },
    });

    if (!response.ok) {
      return new Response(JSON.stringify({ error: "Failed to fetch token" }), {
        status: response.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    const data = await response.json();

    if (data.access_token) {
      console.log("data.access_token", data.access_token);

      const generateRandomNumber = () => {
        return Math.floor(100000000000 + Math.random() * 900000000000); // Ensures 12 digits
      };
      console.log("totalAmount", totalAmount);

      const paymentResponse = await fetch(
        "https://apitest.vipps.no/ecomm/v2/payments/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.access_token}`,
            "Ocp-Apim-Subscription-Key": process.env.VIPPS_SUBSCRIPTION_KEY || "",
            "Merchant-Serial-Number": process.env.VIPPS_MERCHANT_SERIAL_NUMBER || "",
            "Vipps-System-Name": "acme",
            "Vipps-System-Version": "3.1.2",
            "Vipps-System-Plugin-Name": "acme-webshop",
            "Vipps-System-Plugin-Version": "4.5.6",
          },
          body: JSON.stringify({
            customerInfo: {
              mobileNumber: "12345678",
            },
            merchantInfo: {
              merchantSerialNumber: process.env.VIPPS_MERCHANT_SERIAL_NUMBER || "",
              callbackPrefix: process.env.NEXT_PUBLIC_VIPPS_CALLBACKPREFIX,
              fallBack: process.env.NEXT_PUBLIC_VIPPS_FALLBACK,
            },
            transaction: {
              amount: totalAmount * 100,
              orderId: generateRandomNumber(),
              transactionText: "One pair of socks.",
            },
          }),
          credentials: "include",
        }
      );
      console.log("paymentResponse", paymentResponse);

      if (!paymentResponse.ok) {
        return new Response(
          JSON.stringify({ error: "Failed to fetch payment url" }),
          {
            status: paymentResponse.status,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      const paymentData = await paymentResponse.json();

      return new Response(JSON.stringify(paymentData), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
