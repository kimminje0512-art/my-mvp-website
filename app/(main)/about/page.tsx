import { Leaf, Lightbulb, Handshake, ShieldCheck, Award, Truck, Clock, Users } from "lucide-react";

const values = [
  { icon: Handshake, title: "약속", desc: "고객과의 약속을 우선시하며 신뢰를 쌓아갑니다" },
  { icon: Truck, title: "당일 수거", desc: "배출자 중심의 당일 수거 체계를 실현합니다" },
  { icon: Users, title: "소통", desc: "위탁업체와 수거업체가 모두 소통하는 가족 같은 공간" },
  { icon: Leaf, title: "상생", desc: "개인과 기업, 대한민국이 함께 성장하길 기원합니다" },
];

const timeline = [
  { year: "2003", event: "봉광유통 1t 화물차 1대로 사업 시작" },
  { year: "2008", event: "수도권 폐식용유 수거 네트워크 구축 확대" },
  { year: "2012", event: "보성유지바이오 주식회사 법인 설립" },
  { year: "2016", event: "동식물성유지 수거량 증대, 전국 물류망 확대" },
  { year: "2019", event: "배출자 중심 당일 수거 시스템 도입" },
  { year: "2022", event: "신·재생 에너지 원료 안정 공급망 구축" },
  { year: "2025", event: "전국 수거 네트워크 강화 및 수거업체 파트너십 확대" },
];

const certs = [
  "폐기물 수집·운반업 허가",
  "사업자등록 (227-81-24509)",
  "동식물성유지 취급업 등록",
  "폐기물 재활용 신고",
];

const companyInfo = [
  { label: "상호", value: "보성유지바이오 주식회사 (봉광유통)" },
  { label: "대표", value: "김주형" },
  { label: "설립", value: "2003년" },
  { label: "사업자등록번호", value: "227-81-24509" },
  { label: "소재지", value: "경기도 화성시 비봉면 푸른들판로 1123" },
  { label: "사업 분야", value: "동식물성유지 수거·운반, 폐식용유 재활용, 신·재생 에너지 원료 공급" },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#1b4332]/30 to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">회사소개</h1>
          <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
            신·재생 에너지 생산을 위한 안정적인 공급망,<br className="hidden md:block" />
            보성유지바이오 주식회사
          </p>
        </div>
      </section>

      {/* CEO Message */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <div className="p-10 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <h2 className="text-2xl font-bold text-white mb-6">대표 인사말</h2>
            <blockquote className="text-gray-300 leading-relaxed space-y-4">
              <p className="text-xl font-semibold text-[#52b788]">
                &ldquo;다함께 잘먹고 잘살자&rdquo;
              </p>
              <p>
                2003년부터 1톤 화물차 한 대로 시작하여 지금까지 한 길만 묵묵히 걸어왔습니다.
              </p>
              <p>
                수거자의 한계성에 부딪히는 기존 방식에서 벗어나, 배출자 중심의 당일 수거 체계를
                주도적으로 추진 중입니다.
              </p>
              <p>
                위탁업체와 수거업체가 모두 소통하는 가족 같은 공간이 되어
                개인과 기업, 대한민국이 함께 성장하길 기원합니다.
              </p>
            </blockquote>
            <p className="mt-8 text-sm text-gray-500">
              보성유지바이오 주식회사 대표 <span className="text-white font-semibold">김주형</span>
            </p>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 px-4 bg-[#060606]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">회사 개요</h2>
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            {companyInfo.map((info, i) => (
              <div
                key={i}
                className={`flex flex-col sm:flex-row px-8 py-5 ${
                  i < companyInfo.length - 1 ? "border-b border-white/[0.06]" : ""
                }`}
              >
                <span className="text-sm font-semibold text-[#52b788] sm:w-40 shrink-0 mb-1 sm:mb-0">
                  {info.label}
                </span>
                <span className="text-sm text-gray-300">{info.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">핵심 가치</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-8 text-center rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#40916c]/30 transition-colors"
              >
                <v.icon className="w-10 h-10 text-[#52b788] mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{v.title}</h3>
                <p className="text-sm text-gray-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-[#060606]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">연혁</h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#2d6a4f]/30" />
            {timeline.map((t, i) => (
              <div
                key={i}
                className={`relative flex items-start gap-6 mb-10 md:mb-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#40916c] border-2 border-[#060606] mt-1.5" />
                <div className="ml-10 md:ml-0 md:w-1/2 md:px-8">
                  <span className="text-sm font-bold text-[#52b788]">{t.year}</span>
                  <p className="text-gray-300 mt-1">{t.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-12">허가 및 인증</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certs.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]"
              >
                <Award className="w-5 h-5 text-[#d4a373] shrink-0" />
                <span className="text-sm text-gray-300">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
