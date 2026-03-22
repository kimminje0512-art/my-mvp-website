import { Droplets, Truck, Recycle, Beef, Package, Check, ArrowRight, AlertTriangle, Leaf } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Truck,
    title: "폐식용유 수거",
    desc: "가정집, 요식업, 급식소에서 사용 후 발생하는 폐식용유를 안전하고 체계적으로 수거합니다. 정식 폐기물처리 수집·운반 허가업체로서 법적 기준을 준수합니다.",
    features: [
      "배출자 중심 당일 수거 시스템",
      "원하는 날짜에 맞춘 방문 수거",
      "전용 수거 용기 무상 공급",
      "수거 확인서 및 법적 처리 증빙 발행",
      "용기 70% 찰 때 수거 요청 가능",
    ],
  },
  {
    icon: Beef,
    title: "동물성유지 수거",
    desc: "정육점 및 육가공에서 발생하는 동물 생지방·생뼈를 전문적으로 수거합니다. 원하는 품목에 맞는 용기를 선택하여 공급해드립니다.",
    features: [
      "정육점·육가공 전문 수거",
      "동물 생지방·생뼈 처리",
      "품목별 맞춤 용기 공급",
      "정기 방문 수거 일정 조율",
      "위생적이고 안전한 처리",
    ],
  },
  {
    icon: Droplets,
    title: "탕(물)기름 수거",
    desc: "가정집, 요식업, 급식소에서 발생하는 탕(물)기름을 수거합니다. 수분 및 이물질이 들어가지 않게 모아주시면 됩니다.",
    features: [
      "가정집·요식업·급식소 대상",
      "탕(물)기름 전문 처리",
      "간편한 수거 요청 시스템",
      "전국 수거 네트워크",
      "신속한 수거 대응",
    ],
  },
  {
    icon: Recycle,
    title: "신·재생 에너지 원료 공급",
    desc: "수거된 동식물성유지를 바이오디젤 등 신·재생 에너지 생산을 위한 안정적인 원료로 공급합니다. 원료 상태에 따라 업계 최고 가격으로 책정합니다.",
    features: [
      "바이오디젤 원료 안정 공급",
      "원료 상태별 최고 가격 책정",
      "수거업체 거래처 확보 노하우 전수",
      "신·재생 에너지 공급망 구축",
      "지속가능한 자원순환 실현",
    ],
  },
];

const excluded = [
  "지방 또는 기름 외 음식물 쓰레기",
  "일반 쓰레기",
  "물 (수분이 많은 폐기물)",
  "끓여낸 뼈",
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#1b4332]/30 to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
            Services
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">사업소개</h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            음식 조리 시 발생하는 기름을 수분 및 쓰레기 등 기타 이물질이 들어가지 않게
            모아주시면, 안전하게 수거하여 재활용합니다
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto space-y-12">
          {services.map((s, i) => (
            <div
              key={i}
              className="grid md:grid-cols-2 gap-8 p-8 md:p-10 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#40916c]/30 transition-colors"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-[#2d6a4f]/20 flex items-center justify-center mb-5">
                  <s.icon className="w-7 h-7 text-[#52b788]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">{s.title}</h2>
                <p className="text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
                  주요 내용
                </h3>
                <ul className="space-y-3">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#52b788] mt-0.5 shrink-0" />
                      <span className="text-sm text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Excluded items */}
      <section className="py-16 px-4 bg-[#060606]">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl bg-red-500/5 border border-red-500/10">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold text-red-300">수거 제외 품목</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {excluded.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400/50 shrink-0" />
                  <span className="text-sm text-red-300/70">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits for partners */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* 배출업체 */}
          <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-6 h-6 text-[#52b788]" />
              <h3 className="text-xl font-bold text-white">배출업체 혜택</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">정육점, 식당, 육가공, 급식소 등</p>
            <ul className="space-y-3">
              {[
                "필요한 용기 선택 무상 공급",
                "원하는 날짜에 방문 수거",
                "폐식용유 수거 후 신품 식용유를 최저가로 공급",
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#52b788] mt-0.5 shrink-0" />
                  <span className="text-sm text-gray-300">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 수거업체 */}
          <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <div className="flex items-center gap-3 mb-6">
              <Truck className="w-6 h-6 text-[#52b788]" />
              <h3 className="text-xl font-bold text-white">수거업체 혜택</h3>
            </div>
            <p className="text-xs text-gray-500 mb-4">원료 수거 파트너 업체</p>
            <ul className="space-y-3">
              {[
                "원료 상태에 따른 업계 최고 가격 책정",
                "거래처 확보 노하우 전수",
                "안정적인 거래 관계 구축",
              ].map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#52b788] mt-0.5 shrink-0" />
                  <span className="text-sm text-gray-300">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#1b4332]/20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            수거 신청 및 문의
          </h2>
          <p className="text-gray-400 mb-8">
            관련 문의 및 접수해 주시면 확인 후 연락드리겠습니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
            >
              수거 신청하기
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:010-5003-3097"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold text-white bg-white/[0.06] hover:bg-white/10 rounded-full transition-colors"
            >
              전화 문의: 010-5003-3097
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
