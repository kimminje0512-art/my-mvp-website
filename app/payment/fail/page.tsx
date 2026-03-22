"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentFailPage() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  const message = searchParams.get("message");

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="text-center max-w-md">
        <XCircle className="w-16 h-16 text-red-400 mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-white mb-3">결제에 실패했습니다</h1>
        <p className="text-gray-400 mb-2">
          {message || "결제 처리 중 문제가 발생했습니다."}
        </p>
        {code && <p className="text-xs text-gray-500 mb-8">오류 코드: {code}</p>}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/pricing"
            className="px-8 py-3 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
          >
            다시 시도하기
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3 font-semibold text-white bg-white/[0.06] hover:bg-white/10 rounded-full transition-colors"
          >
            문의하기
          </Link>
        </div>
      </div>
    </div>
  );
}
