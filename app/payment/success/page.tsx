"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const confirm = async () => {
      const paymentKey = searchParams.get("paymentKey");
      const orderId = searchParams.get("orderId");
      const amount = searchParams.get("amount");

      if (!paymentKey || !orderId || !amount) {
        setError("결제 정보가 없습니다.");
        setLoading(false);
        return;
      }

      try {
        // 서버에서 결제 승인
        const res = await fetch("/api/payments/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            paymentKey,
            orderId,
            amount: parseInt(amount),
          }),
        });

        if (!res.ok) throw new Error("결제 확인 실패");

        const payment = await res.json();

        // Firestore에 결제 내역 저장
        await addDoc(collection(db, "payments"), {
          paymentKey,
          orderId,
          amount: parseInt(amount),
          status: payment.status || "DONE",
          method: payment.method || "CARD",
          orderName: payment.orderName || "",
          approvedAt: payment.approvedAt || new Date().toISOString(),
          createdAt: serverTimestamp(),
        });

        setLoading(false);
      } catch {
        setError("결제 확인 중 오류가 발생했습니다.");
        setLoading(false);
      }
    };

    confirm();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-white/10 border-t-[#40916c] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">결제 확인 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <Link href="/pricing" className="text-[#52b788] hover:underline">
            요금안내로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="text-center max-w-md">
        <CheckCircle className="w-16 h-16 text-[#52b788] mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-3">결제가 완료되었습니다!</h1>
        <p className="text-gray-400 mb-8">
          서비스 신청이 정상적으로 완료되었습니다. 담당 매니저가 영업일 기준 1~2일 내에
          연락드리겠습니다.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
