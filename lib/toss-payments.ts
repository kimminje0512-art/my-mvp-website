import { loadPaymentWidget } from "@tosspayments/payment-widget-sdk";

export const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!;
export const secretKey = process.env.TOSS_SECRET_KEY!;

export const getPaymentWidget = async (customerKey: string) => {
  return await loadPaymentWidget(clientKey, customerKey);
};

export const confirmPayment = async (
  paymentKey: string,
  orderId: string,
  amount: number
) => {
  const response = await fetch(
    "https://api.tosspayments.com/v1/payments/confirm",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(secretKey + ":").toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    }
  );

  if (!response.ok) {
    throw new Error("결제 확인 실패");
  }

  return response.json();
};
