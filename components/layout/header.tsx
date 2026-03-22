"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, LogOut, UserCircle } from "lucide-react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

const navLinks = [
  { href: "/", label: "홈" },
  { href: "/about", label: "회사소개" },
  { href: "/services", label: "사업소개" },
  { href: "/pricing", label: "요금안내" },
  { href: "/contact", label: "수거 신청 및 문의" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoaded(true);
    });
    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/";
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/boseong-logo.png"
              alt="보성유지바이오"
              width={140}
              height={40}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {authLoaded && user ? (
              <>
                <Link
                  href="/profile"
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                >
                  <UserCircle className="w-4 h-4" />
                  마이페이지
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 text-sm font-medium text-white bg-white/[0.06] hover:bg-white/10 rounded-full transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  로그아웃
                </button>
              </>
            ) : authLoaded ? (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm text-gray-300 hover:text-white transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2 text-sm font-medium text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full transition-colors"
                >
                  회원가입
                </Link>
              </>
            ) : null}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-[#0a0a0a]/95 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-6 gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 text-lg text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-white/10 my-4" />
          {authLoaded && user ? (
            <>
              <Link
                href="/profile"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-lg text-gray-300 hover:text-white rounded-lg flex items-center gap-2"
              >
                <UserCircle className="w-5 h-5" />
                마이페이지
              </Link>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="px-4 py-3 text-lg text-center font-medium text-white bg-white/[0.06] hover:bg-white/10 rounded-full flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                로그아웃
              </button>
            </>
          ) : authLoaded ? (
            <>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-lg text-gray-300 hover:text-white rounded-lg"
              >
                로그인
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-lg text-center font-medium text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-full"
              >
                회원가입
              </Link>
            </>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
