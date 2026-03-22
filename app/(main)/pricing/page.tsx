import { Check, HelpCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "기본",
    price: "무료",
    period: "",
    desc: "소규모 음식점 및 개인사업자",
    highlight: false,
    features: [
      "월 1회 정기 수거",
      "50L 이하 처리",
      "전용 수거 용기 1개 제공",
      "수거 확인서 발행",
      "전화 상담 지원",
    ],
  },
  {
    name: "프로",
    price: "100",
    period: "원/월",
    desc: "중규모 외식업체 및 급식시설",
    highlight: true,
    features: [
      "월 4회 정기 수거",
      "200L 이하 처리",
      "전용 수거 용기 3개 제공",
      "수거/처리 증빙 서류 발행",
      "전담 매니저 배정",
      "실시간 수거 현황 모니터링",
      "월간 리포트 제공",
    ],
  },
  {
    name: "엔터프라이즈",
    price: "별도 협의",
    period: "",
    desc: "대규모 식품공장 및 프랜차이즈",
    highlight: false,
    features: [
      "맞춤형 수거 스케줄",
      "무제한 처리량",
      "전용 수거 설비 설치",
      "법규 준수 컨설팅",
      "전담 팀 배정",
      "ESG 리포트 제공",
      "바이오디젤 원료 매입 가능",
      "24시간 긴급 수거 대응",
    ],
  },
];

const faqs = [
  {
    q: "최소 계약 기간이 있나요?",
    a: "기본 플랜은 별도 계약 없이 이용 가능합니다. 프로 및 엔터프라이즈 플랜은 최소 3개월 계약으로 진행됩니다.",
  },
  {
    q: "수거 용기는 어떻게 제공되나요?",
    a: "전용 스테인리스 수거 용기를 무상으로 제공하며, 수거 시 깨끗한 빈 용기로 교체해 드립니다.",
  },
  {
    q: "추가 수거 요청이 가능한가요?",
    a: "네, 정기 수거 외에 추가 수거를 요청하실 수 있습니다. 추가 수거 비용은 플랜에 따라 다르며, 엔터프라이즈는 무료입니다.",
  },
  {
    q: "폐식용유 매입도 가능한가요?",
    a: "대량 발생 업체의 경우 폐식용유를 매입하는 형태로도 진행 가능합니다. 상담을 통해 자세한 조건을 안내드립니다.",
  },
];

export default function PricingPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#1b4332]/30 to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">요금 안내</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            업체 규모에 맞는 최적의 폐식용유 수거 서비스를 선택하세요
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl border transition-colors ${
                p.highlight
                  ? "bg-[#2d6a4f]/10 border-[#40916c]/50 shadow-[0_0_40px_rgba(45,106,79,0.1)]"
                  : "bg-white/[0.02] border-white/[0.06] hover:border-white/10"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-semibold text-white bg-[#2d6a4f] rounded-full">
                  인기
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-2">{p.name}</h3>
              <p className="text-sm text-gray-400 mb-6">{p.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-black text-white">{p.price}</span>
                {p.period && (
                  <span className="text-sm text-gray-400 ml-1">{p.period}</span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#52b788] mt-0.5 shrink-0" />
                    <span className="text-sm text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={
                  p.name === "엔터프라이즈"
                    ? "/contact"
                    : p.name === "프로"
                      ? "/pricing/pro"
                      : "/pricing/basic"
                }
                className={`block w-full text-center py-3 rounded-full font-semibold text-sm transition-colors ${
                  p.highlight
                    ? "bg-[#2d6a4f] text-white hover:bg-[#40916c]"
                    : "bg-white/[0.06] text-white hover:bg-white/10"
                }`}
              >
                {p.name === "엔터프라이즈" ? "상담 문의" : "시작하기"}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-[#060606]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            자주 묻는 질문
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-white/[0.03] border border-white/[0.06]"
              >
                <div className="flex items-start gap-3 mb-3">
                  <HelpCircle className="w-5 h-5 text-[#d4a373] mt-0.5 shrink-0" />
                  <h3 className="font-semibold text-white">{f.q}</h3>
                </div>
                <p className="text-sm text-gray-400 ml-8 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-gray-400 mb-6">
            어떤 플랜이 적합한지 모르시겠나요?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
          >
            맞춤 상담 받기
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
