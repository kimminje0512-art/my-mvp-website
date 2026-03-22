import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/about", label: "회사소개" },
  { href: "/services", label: "서비스" },
  { href: "/pricing", label: "요금안내" },
  { href: "/contact", label: "문의하기" },
];

const serviceLinks = [
  { href: "/services", label: "동식물성유지 제조" },
  { href: "/services", label: "폐식용유 수거" },
  { href: "/services", label: "바이오디젤 생산" },
  { href: "/services", label: "재활용 컨설팅" },
];

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/boseong-logo.png"
                alt="보성유지바이오"
                width={140}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              보성유지바이오 주식회사 — 동식물성유지 제조 및 폐식용유 수거·재활용 전문기업.
              친환경 바이오디젤 생산과 지속가능한 자원순환에 앞장섭니다.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#2d6a4f] flex items-center justify-center transition-colors"
              >
                <span className="text-xs text-gray-400 hover:text-white">Blog</span>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#2d6a4f] flex items-center justify-center transition-colors"
              >
                <span className="text-xs text-gray-400 hover:text-white">YT</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              바로가기
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#52b788] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              서비스
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#52b788] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              연락처
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#40916c] mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">
                  경기도 화성시 비봉면 푸른들판로 1123
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#40916c] shrink-0" />
                <span className="text-sm text-gray-400">010-5003-3097</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#40916c] shrink-0" />
                <span className="text-sm text-gray-400">bosungbiomass@naver.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; 보성유지바이오 주식회사 SINCE 2003 All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
