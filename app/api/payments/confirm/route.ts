import { NextRequest, NextResponse } from "next/server";

const secretKey = process.env.TOSS_SECRET_KEY!;

export async function POST(request: NextRequest) {
  try {
    const { paymentKey, orderId, amount } = await request.json();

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
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.message || "결제 확인 실패" },
        { status: 400 }
      );
    }

    const payment = await response.json();
    return NextResponse.json(payment);
  } catch {
    return NextResponse.json(
      { error: "결제 확인에 실패했습니다." },
      { status: 500 }
    );
  }
}
