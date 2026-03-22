import HeroSection from "@/components/hero/hero-section";
import {
  Recycle,
  Truck,
  ShieldCheck,
  Handshake,
  ArrowRight,
  Leaf,
  Factory,
  Users,
  Clock,
  Beef,
  Droplets,
  Package,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Truck,
    title: "당일 수거 시스템",
    desc: "배출자 중심의 당일 수거 체계를 주도적으로 추진하여, 원하시는 날짜에 맞춰 신속하게 방문 수거합니다.",
  },
  {
    icon: Handshake,
    title: "약속을 우선시합니다",
    desc: "2003년부터 한 길을 걸어온 신뢰. 보성유지바이오는 고객과의 약속을 가장 소중히 여깁니다.",
  },
  {
    icon: ShieldCheck,
    title: "폐기물 수집·운반 허가",
    desc: "정식 폐기물처리 수집·운반 허가업체로서 법적 기준을 준수한 안전한 수거·처리를 보장합니다.",
  },
  {
    icon: Recycle,
    title: "신·재생 에너지 원료 공급",
    desc: "수거된 동식물성유지를 바이오디젤 등 신·재생 에너지 생산을 위한 안정적인 원료로 공급합니다.",
  },
];

const collectibles = [
  {
    icon: Beef,
    title: "동물성유",
    desc: "정육점 및 육가공에서 발생하는 동물 생지방·생뼈",
  },
  {
    icon: Droplets,
    title: "탕(물)기름",
    desc: "가정집, 요식업, 급식소에서 발생하는 탕(물)기름",
  },
  {
    icon: Package,
    title: "폐식용유",
    desc: "가정집, 요식업, 급식소에서 사용 후 버리는 기름",
  },
];

const steps = [
  { num: "01", icon: Package, title: "용기 공급", desc: "필요한 수거 용기를 무상으로 공급해드립니다" },
  { num: "02", icon: Clock, title: "수거 요청", desc: "용기의 70%가 찼을 때 수거를 요청해주세요" },
  { num: "03", icon: Truck, title: "방문 수거", desc: "원하시는 날짜에 맞춰 방문 수거합니다" },
  { num: "04", icon: Recycle, title: "재활용", desc: "수거된 유지를 신·재생 에너지 원료로 재활용합니다" },
];

const stats = [
  { value: "2003", label: "설립연도", icon: Factory },
  { value: "20년+", label: "업력", icon: ShieldCheck },
  { value: "당일", label: "수거 시스템", icon: Clock },
  { value: "전국", label: "수거 네트워크", icon: Users },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroSection />

      {/* Slogan */}
      <section className="py-16 px-4 bg-[#0d0d0d] border-b border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg md:text-2xl text-gray-300 font-light leading-relaxed">
            &ldquo;신·재생 에너지 생산을 위한 안정적인 공급망&rdquo;
          </p>
          <p className="text-sm text-gray-500 mt-3">
            저희 보성은 원료 확보(수거)에 앞장서고 있는 기업입니다
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
              Why Boseong Bio
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              왜 보성유지바이오인가?
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              2003년부터 20년 넘게 한 길을 걸어온 동식물성유지 전문기업
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#40916c]/40 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2d6a4f]/20 flex items-center justify-center mb-5 group-hover:bg-[#2d6a4f]/30 transition-colors">
                  <f.icon className="w-6 h-6 text-[#52b788]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collectibles - 재활용 대상 */}
      <section className="py-24 px-4 bg-[#060606]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#d4a373] uppercase tracking-widest mb-3">
              Collection Items
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              재활용 대상 폐기물
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              조리 시 발생하는 기름을 이물질 없이 모아주시면 수거해드립니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {collectibles.map((c, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center"
              >
                <div className="w-14 h-14 rounded-full bg-[#2d6a4f]/20 flex items-center justify-center mx-auto mb-5">
                  <c.icon className="w-7 h-7 text-[#52b788]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{c.title}</h3>
                <p className="text-sm text-gray-400">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-red-500/5 border border-red-500/10 text-center">
            <p className="text-sm text-red-300/70">
              <strong>수거 제외 품목:</strong> 지방 또는 기름 외 음식물 쓰레기, 쓰레기, 물, 끓여낸 뼈 등
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
              Process
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              배출 · 수거 절차
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="relative text-center">
                <div className="text-5xl font-black text-white/[0.04] absolute top-0 left-1/2 -translate-x-1/2">
                  {s.num}
                </div>
                <div className="relative pt-8">
                  <div className="w-16 h-16 rounded-full bg-[#2d6a4f]/20 border border-[#2d6a4f]/30 flex items-center justify-center mx-auto mb-5">
                    <s.icon className="w-7 h-7 text-[#52b788]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-400">{s.desc}</p>
                </div>
                {i < 3 && (
                  <ArrowRight className="hidden md:block absolute top-16 -right-4 w-6 h-6 text-white/10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits - 배출업체 혜택 */}
      <section className="py-24 px-4 bg-[#060606]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              배출업체 혜택
            </h2>
            <p className="text-gray-400">정육점, 식당, 육가공 등 배출업체를 위한 서비스</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Package, title: "용기 무상 공급", desc: "원하는 품목에 맞는 수거 용기를 무상으로 공급해드립니다" },
              { icon: Truck, title: "원하는 날짜 방문 수거", desc: "배출업체가 원하는 날짜와 시간에 맞춰 직접 방문하여 수거합니다" },
              { icon: Leaf, title: "신품 식용유 최저가 공급", desc: "폐식용유 수거 후 새 식용유를 최저가로 공급해드립니다" },
            ].map((b, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <b.icon className="w-8 h-8 text-[#52b788] mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{b.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div
                key={i}
                className="p-8 text-center rounded-2xl bg-white/[0.03] border border-white/[0.06]"
              >
                <s.icon className="w-8 h-8 text-[#52b788] mx-auto mb-4" />
                <div className="text-3xl md:text-4xl font-black text-white mb-2">
                  {s.value}
                </div>
                <div className="text-sm text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#1b4332]/30">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            수거 신청 및 문의
          </h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            관련 문의 및 접수해 주시면 확인 후 연락드리겠습니다.<br />
            배출업체·수거업체 모두 환영합니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
            >
              수거 신청하기
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:010-5003-3097"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-white/[0.06] hover:bg-white/10 rounded-full transition-colors"
            >
              전화 상담: 010-5003-3097
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
