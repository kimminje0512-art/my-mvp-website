"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { loadTossPayments } from "@tosspayments/tosspayments-sdk";
import { Check, ArrowLeft, Shield, Clock, Truck } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const PLANS: Record<
  string,
  {
    name: string;
    price: number;
    priceLabel: string;
    period: string;
    desc: string;
    features: string[];
    details: { icon: typeof Shield; title: string; desc: string }[];
  }
> = {
  basic: {
    name: "기본",
    price: 0,
    priceLabel: "무료",
    period: "",
    desc: "소규모 음식점 및 개인사업자를 위한 기본 수거 서비스",
    features: [
      "월 1회 정기 수거",
      "50L 이하 처리",
      "전용 수거 용기 1개 제공",
      "수거 확인서 발행",
      "전화 상담 지원",
    ],
    details: [
      {
        icon: Truck,
        title: "월 1회 정기 수거",
        desc: "매월 지정된 날짜에 전문 수거 차량이 방문하여 폐식용유를 안전하게 수거합니다. 수거 일정은 상담을 통해 조정 가능합니다.",
      },
      {
        icon: Shield,
        title: "법적 처리 증빙",
        desc: "수거 확인서를 발행하여 폐기물 관련 법규를 준수할 수 있도록 지원합니다. 환경부 규정에 맞는 공식 문서를 제공합니다.",
      },
      {
        icon: Clock,
        title: "간편한 신청",
        desc: "온라인 신청 후 별도 비용 없이 서비스를 이용하실 수 있습니다. 50L 이하 소규모 발생 업체에 최적화된 플랜입니다.",
      },
    ],
  },
  pro: {
    name: "프로",
    price: 100,
    priceLabel: "100",
    period: "원/월",
    desc: "중규모 외식업체 및 급식시설을 위한 프리미엄 수거 서비스",
    features: [
      "월 4회 정기 수거",
      "200L 이하 처리",
      "전용 수거 용기 3개 제공",
      "수거/처리 증빙 서류 발행",
      "전담 매니저 배정",
      "실시간 수거 현황 모니터링",
      "월간 리포트 제공",
    ],
    details: [
      {
        icon: Truck,
        title: "주 1회 정기 수거",
        desc: "매주 지정된 요일에 수거 차량이 방문합니다. 긴급 수거가 필요한 경우 전담 매니저를 통해 추가 수거를 요청하실 수 있습니다.",
      },
      {
        icon: Shield,
        title: "전담 매니저 배정",
        desc: "고객사 전담 매니저가 배정되어 수거 일정 관리, 문의 대응, 월간 리포트 제공 등 맞춤형 서비스를 제공합니다.",
      },
      {
        icon: Clock,
        title: "실시간 모니터링",
        desc: "수거 현황을 실시간으로 확인할 수 있는 대시보드를 제공합니다. 수거 이력, 처리 현황, 월별 통계를 한눈에 파악할 수 있습니다.",
      },
    ],
  },
};

const CLIENT_KEY = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!;

export default function PlanDetailPage() {
  const params = useParams();
  const plan = PLANS[params.plan as string];

  const tossPaymentRef = useRef<Awaited<ReturnType<Awaited<ReturnType<typeof loadTossPayments>>["payment"]>> | null>(null);
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState(false);
  const [processing, setProcessing] = useState(false);

  const initSDK = useCallback(async () => {
    if (!plan || plan.price === 0) return;

    try {
      const tossPayments = await loadTossPayments(CLIENT_KEY);
      const customerKey = uuidv4();
      const payment = tossPayments.payment({ customerKey });
      tossPaymentRef.current = payment;
      setSdkReady(true);
      setSdkError(false);
    } catch (err) {
      console.error("TossPayments SDK 초기화 실패:", err);
      setSdkError(true);
    }
  }, [plan]);

  useEffect(() => {
    initSDK();
  }, [initSDK]);

  if (!plan) {
    return (
      <div className="pt-20 min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] px-4">
        <h1 className="text-2xl font-bold text-white mb-4">존재하지 않는 플랜입니다</h1>
        <Link
          href="/pricing"
          className="text-[#52b788] hover:underline flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          요금안내로 돌아가기
        </Link>
      </div>
    );
  }

  const handlePayment = async () => {
    if (!tossPaymentRef.current || !sdkReady) return;
    setProcessing(true);

    const orderId = uuidv4();

    try {
      // API 개별 연동: 카드 결제창 호출
      await tossPaymentRef.current.requestPayment({
        method: "CARD",
        amount: {
          value: plan.price,
          currency: "KRW",
        },
        orderId,
        orderName: `보성유지바이오 ${plan.name} 플랜`,
        successUrl: `${window.location.origin}/payment/success`,
        failUrl: `${window.location.origin}/payment/fail`,
      });
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      if (error.code === "USER_CANCEL") {
        // 사용자가 결제를 취소한 경우
        console.log("결제 취소");
      } else {
        console.error("결제 요청 실패:", error);
      }
      setProcessing(false);
    }
  };

  const [freeSubmitting, setFreeSubmitting] = useState(false);
  const [freeSubmitted, setFreeSubmitted] = useState(false);

  const handleFreeSignup = async () => {
    setFreeSubmitting(true);
    try {
      await addDoc(collection(db, "subscriptions"), {
        plan: "basic",
        price: 0,
        status: "active",
        createdAt: serverTimestamp(),
      });
      setFreeSubmitted(true);
    } catch (err) {
      console.error("신청 실패:", err);
      alert("신청 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setFreeSubmitting(false);
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#1b4332]/30 to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            요금안내로 돌아가기
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold text-[#52b788] bg-[#2d6a4f]/20 rounded-full mb-3">
                {plan.name} 플랜
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-white">{plan.desc}</h1>
            </div>
            <div className="text-right shrink-0">
              <span className="text-4xl font-black text-white">{plan.priceLabel}</span>
              {plan.period && (
                <span className="text-sm text-gray-400 ml-1">{plan.period}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-10">
          {/* Left: Details */}
          <div className="lg:col-span-3 space-y-10">
            {/* Features */}
            <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h2 className="text-xl font-bold text-white mb-6">포함 서비스</h2>
              <ul className="space-y-4">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#52b788] mt-0.5 shrink-0" />
                    <span className="text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Detail Cards */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">상세 안내</h2>
              {plan.details.map((d, i) => (
                <div
                  key={i}
                  className="p-6 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <d.icon className="w-5 h-5 text-[#52b788]" />
                    <h3 className="font-semibold text-white">{d.title}</h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Payment */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <h2 className="text-lg font-bold text-white mb-4">
                  {plan.price === 0 ? "무료 신청" : "결제하기"}
                </h2>

                {plan.price === 0 ? (
                  /* Free plan */
                  <div>
                    {freeSubmitted ? (
                      <div className="text-center py-4">
                        <p className="text-[#52b788] font-semibold mb-2">신청 완료!</p>
                        <p className="text-sm text-gray-400">담당자가 연락하여 수거 일정을 안내드리겠습니다.</p>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm text-gray-400 mb-6">
                          기본 플랜은 무료로 이용 가능합니다. 신청 후 담당자가 연락하여 수거 일정을
                          안내드립니다.
                        </p>
                        <button
                          onClick={handleFreeSignup}
                          disabled={freeSubmitting}
                          className="w-full py-3 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full transition-colors"
                        >
                          {freeSubmitting ? "신청 중..." : "무료로 시작하기"}
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  /* Paid plan - TossPayments SDK */
                  <div>
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                      <span className="text-sm text-gray-400">결제 금액</span>
                      <span className="text-xl font-bold text-white">
                        {plan.priceLabel}
                        {plan.period}
                      </span>
                    </div>

                    {/* 결제 수단 안내 */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-blue-400">카드</span>
                        </div>
                        <div>
                          <p className="text-sm text-white font-medium">신용・체크카드</p>
                          <p className="text-xs text-gray-500">카드/간편결제 통합결제창</p>
                        </div>
                      </div>
                    </div>

                    {sdkError && (
                      <div className="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center">
                        <p className="text-sm text-red-400 mb-3">결제 시스템을 불러오지 못했습니다</p>
                        <button
                          onClick={() => {
                            setSdkError(false);
                            initSDK();
                          }}
                          className="text-sm text-white underline hover:no-underline"
                        >
                          다시 시도
                        </button>
                      </div>
                    )}

                    <button
                      onClick={handlePayment}
                      disabled={!sdkReady || processing || sdkError}
                      className="w-full py-3 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full transition-colors"
                    >
                      {processing
                        ? "결제 진행 중..."
                        : sdkReady
                          ? `${plan.priceLabel}원 결제하기`
                          : "결제 준비 중..."}
                    </button>

                    <p className="text-xs text-gray-500 mt-4 text-center">
                      TossPayments를 통해 안전하게 결제됩니다
                    </p>
                  </div>
                )}
              </div>

              {/* Help */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-center">
                <p className="text-xs text-gray-500">
                  도움이 필요하신가요?{" "}
                  <Link href="/contact" className="text-[#52b788] hover:underline">
                    문의하기
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
