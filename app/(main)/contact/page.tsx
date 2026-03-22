"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const serviceOptions = [
  "폐식용유 수거 (배출업체)",
  "동물성유지 수거 (정육점/육가공)",
  "탕(물)기름 수거",
  "수거업체 파트너 문의",
  "신품 식용유 공급 문의",
  "기타 문의",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await addDoc(collection(db, "inquiries"), {
        ...form,
        status: "new",
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (err) {
      console.error("문의 저장 실패:", err);
      setError("문의 접수 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[#2d6a4f]/20 flex items-center justify-center mx-auto mb-6">
            <Send className="w-8 h-8 text-[#52b788]" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">문의가 접수되었습니다</h2>
          <p className="text-gray-400">영업일 기준 1~2일 내에 담당자가 연락드리겠습니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#1b4332]/30 to-[#0a0a0a]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#40916c] uppercase tracking-widest mb-3">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">문의하기</h1>
          <p className="text-lg text-gray-400">
            궁금한 점이 있으시면 언제든 연락해주세요
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    이름 *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors"
                    placeholder="홍길동"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    이메일 *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    연락처
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors"
                    placeholder="010-1234-5678"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    업체명
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors"
                    placeholder="(주)그린푸드"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  서비스 유형
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors"
                >
                  <option value="" className="bg-[#1a1a1a]">
                    선택해주세요
                  </option>
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#1a1a1a]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  문의 내용 *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      e.currentTarget.form?.requestSubmit();
                    }
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-gray-500 focus:border-[#40916c] focus:outline-none focus:ring-1 focus:ring-[#40916c] transition-colors resize-y"
                  placeholder="문의하실 내용을 작성해주세요 (Shift+Enter로 줄바꿈)"
                />
              </div>

              {error && (
                <p className="text-sm text-red-400">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-4 font-semibold text-white bg-[#2d6a4f] hover:bg-[#40916c] disabled:bg-gray-700 disabled:cursor-not-allowed rounded-full transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                {submitting ? "접수 중..." : "문의 보내기"}
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="font-semibold text-white mb-6">연락처 정보</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#40916c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-gray-300">경기도 화성시 비봉면 푸른들판로 1123</p>
                    <p className="text-xs text-gray-500">보성유지바이오 주식회사</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#40916c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-gray-300">010-5003-3097</p>
                    <p className="text-sm text-gray-300">010-6228-9537</p>
                    <p className="text-xs text-gray-500">FAX: 0504-265-9537</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#40916c] shrink-0" />
                  <span className="text-sm text-gray-300">bosungbiomass@naver.com</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#40916c]" />
                영업시간
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between text-gray-300">
                  <span>월~금</span>
                  <span>09:00 - 18:00</span>
                </li>
                <li className="flex justify-between text-gray-300">
                  <span>토요일</span>
                  <span>09:00 - 13:00</span>
                </li>
                <li className="flex justify-between text-gray-500">
                  <span>일·공휴일</span>
                  <span>휴무</span>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="h-48 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
              <span className="text-sm text-gray-500">지도 영역</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
