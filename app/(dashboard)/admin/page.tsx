"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import {
  collection,
  getDocs,
  orderBy,
  query,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  MessageSquare,
  Package,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Trash2,
  Eye,
} from "lucide-react";

type Tab = "dashboard" | "users" | "payments" | "inquiries" | "subscriptions";

interface UserRecord {
  id: string;
  email: string;
  displayName?: string;
  role: string;
  createdAt: { seconds: number } | null;
}

interface PaymentRecord {
  id: string;
  orderName: string;
  orderId: string;
  amount: number;
  status: string;
  method: string;
  approvedAt?: string;
  createdAt: { seconds: number } | null;
}

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  status: string;
  createdAt: { seconds: number } | null;
}

interface SubscriptionRecord {
  id: string;
  plan: string;
  price: number;
  status: string;
  createdAt: { seconds: number } | null;
}

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("dashboard");

  const [users, setUsers] = useState<UserRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>([]);

  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);

  // Auth check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        router.push("/login");
        return;
      }
      setUser(firebaseUser);

      const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
      if (userDoc.exists() && userDoc.data().role === "admin") {
        setIsAdmin(true);
      } else {
        router.push("/profile");
        return;
      }

      setLoading(false);
    });
    return unsubscribe;
  }, [router]);

  // Fetch all data
  useEffect(() => {
    if (!isAdmin) return;

    const fetchAll = async () => {
      try {
        // Users
        const usersSnap = await getDocs(query(collection(db, "users"), orderBy("createdAt", "desc")));
        setUsers(usersSnap.docs.map((d) => ({ id: d.id, ...d.data() } as UserRecord)));

        // Payments
        const paymentsSnap = await getDocs(query(collection(db, "payments"), orderBy("createdAt", "desc")));
        setPayments(paymentsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as PaymentRecord)));

        // Inquiries
        const inquiriesSnap = await getDocs(query(collection(db, "inquiries"), orderBy("createdAt", "desc")));
        setInquiries(inquiriesSnap.docs.map((d) => ({ id: d.id, ...d.data() } as InquiryRecord)));

        // Subscriptions
        const subsSnap = await getDocs(query(collection(db, "subscriptions"), orderBy("createdAt", "desc")));
        setSubscriptions(subsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as SubscriptionRecord)));
      } catch (err) {
        console.error("데이터 조회 실패:", err);
      }
    };

    fetchAll();
  }, [isAdmin]);

  const formatDate = (ts: { seconds: number } | null) => {
    if (!ts) return "-";
    return new Date(ts.seconds * 1000).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalRevenue = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const newInquiries = inquiries.filter((i) => i.status === "new").length;

  const handleInquiryStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, "inquiries", id), { status });
    setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    if (selectedInquiry?.id === id) setSelectedInquiry({ ...selectedInquiry, status });
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;
    await deleteDoc(doc(db, "inquiries", id));
    setInquiries((prev) => prev.filter((i) => i.id !== id));
    if (selectedInquiry?.id === id) setSelectedInquiry(null);
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[#f0f2f5]">
        <div className="w-10 h-10 border-2 border-gray-200 border-t-[#40916c] rounded-full animate-spin" />
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard; count?: number }[] = [
    { key: "dashboard", label: "대시보드", icon: LayoutDashboard },
    { key: "users", label: "회원 관리", icon: Users, count: users.length },
    { key: "payments", label: "결제 내역", icon: CreditCard, count: payments.length },
    { key: "inquiries", label: "문의 관리", icon: MessageSquare, count: newInquiries || undefined },
    { key: "subscriptions", label: "구독 관리", icon: Package, count: subscriptions.length },
  ];

  return (
    <div className="pt-20 min-h-screen bg-[#f0f2f5]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-2">
              <ArrowLeft className="w-4 h-4" /> 홈으로
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">
              환영합니다, {user?.displayName || "관리자"}님
            </h1>
            <p className="text-gray-500 text-sm mt-1">보성유지바이오 관리자 대시보드</p>
          </div>
          <Image src="/boseong-logo.png" alt="로고" width={120} height={35} className="h-7 w-auto object-contain" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); setSelectedInquiry(null); }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.key
                  ? "bg-[#2d6a4f] text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
              {t.count !== undefined && (
                <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                  tab === t.key ? "bg-white/20" : "bg-gray-100 text-gray-500"
                }`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ── Dashboard ── */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "총 회원수", value: users.length + "명", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                { label: "총 매출", value: totalRevenue.toLocaleString() + "원", icon: TrendingUp, color: "text-[#2d6a4f]", bg: "bg-green-50" },
                { label: "결제 건수", value: payments.length + "건", icon: CreditCard, color: "text-purple-600", bg: "bg-purple-50" },
                { label: "신규 문의", value: newInquiries + "건", icon: MessageSquare, color: "text-orange-600", bg: "bg-orange-50" },
              ].map((s, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{s.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Payments */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-4">최근 결제</h3>
                {payments.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{p.orderName || "결제"}</p>
                      <p className="text-xs text-gray-400">{formatDate(p.createdAt)}</p>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{(p.amount || 0).toLocaleString()}원</span>
                  </div>
                ))}
                {payments.length === 0 && <p className="text-sm text-gray-400 py-4 text-center">결제 내역 없음</p>}
              </div>

              {/* Recent Inquiries */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-4">최근 문의</h3>
                {inquiries.slice(0, 5).map((inq) => (
                  <div key={inq.id} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{inq.name} — {inq.service || "일반 문의"}</p>
                      <p className="text-xs text-gray-400">{formatDate(inq.createdAt)}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      inq.status === "new" ? "bg-orange-50 text-orange-600" :
                      inq.status === "resolved" ? "bg-green-50 text-green-600" :
                      "bg-gray-50 text-gray-500"
                    }`}>
                      {inq.status === "new" ? "신규" : inq.status === "resolved" ? "완료" : inq.status}
                    </span>
                  </div>
                ))}
                {inquiries.length === 0 && <p className="text-sm text-gray-400 py-4 text-center">문의 내역 없음</p>}
              </div>
            </div>
          </div>
        )}

        {/* ── Users ── */}
        {tab === "users" && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">회원 목록</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">이름</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">이메일</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">역할</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">가입일</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-4 text-sm font-medium text-gray-800">{u.displayName || "-"}</td>
                      <td className="py-4 text-sm text-gray-600">{u.email}</td>
                      <td className="py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          u.role === "admin" ? "bg-purple-50 text-purple-600" : "bg-gray-50 text-gray-500"
                        }`}>
                          {u.role === "admin" ? "관리자" : "회원"}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-gray-500">{formatDate(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {users.length === 0 && <p className="text-sm text-gray-400 py-8 text-center">회원 데이터 없음</p>}
            </div>
          </div>
        )}

        {/* ── Payments ── */}
        {tab === "payments" && (
          <div className="space-y-6">
            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 mb-1">총 매출</p>
                <p className="text-3xl font-black text-[#2d6a4f]">{totalRevenue.toLocaleString()}원</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 mb-1">총 결제 건수</p>
                <p className="text-3xl font-black text-gray-900">{payments.length}건</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 mb-1">완료된 결제</p>
                <p className="text-3xl font-black text-gray-900">{payments.filter(p => p.status === "DONE").length}건</p>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6">결제 내역</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">주문명</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">날짜</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">결제수단</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">상태</th>
                      <th className="text-right text-xs font-medium text-gray-400 pb-3">금액</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id} className="border-b border-gray-50 last:border-0">
                        <td className="py-4 text-sm font-medium text-gray-800">{p.orderName || "-"}</td>
                        <td className="py-4 text-sm text-gray-500">{formatDate(p.createdAt)}</td>
                        <td className="py-4 text-sm text-gray-500">{p.method || "카드"}</td>
                        <td className="py-4">
                          {p.status === "DONE" ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
                              <CheckCircle className="w-3 h-3" /> 완료
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-red-700 bg-red-50 px-2.5 py-1 rounded-full">
                              <XCircle className="w-3 h-3" /> {p.status}
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right text-sm font-bold text-gray-900">{(p.amount || 0).toLocaleString()}원</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {payments.length === 0 && <p className="text-sm text-gray-400 py-8 text-center">결제 내역 없음</p>}
              </div>
            </div>
          </div>
        )}

        {/* ── Inquiries ── */}
        {tab === "inquiries" && (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* List */}
            <div className={`${selectedInquiry ? "lg:col-span-3" : "lg:col-span-5"} bg-white rounded-2xl p-6 border border-gray-100 shadow-sm`}>
              <h2 className="text-lg font-bold text-gray-900 mb-6">문의 목록</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">이름</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">서비스</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">날짜</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">상태</th>
                      <th className="text-right text-xs font-medium text-gray-400 pb-3">관리</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq) => (
                      <tr
                        key={inq.id}
                        className={`border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 transition-colors ${
                          selectedInquiry?.id === inq.id ? "bg-green-50/50" : ""
                        }`}
                        onClick={() => setSelectedInquiry(inq)}
                      >
                        <td className="py-4">
                          <p className="text-sm font-medium text-gray-800">{inq.name}</p>
                          <p className="text-xs text-gray-400">{inq.email}</p>
                        </td>
                        <td className="py-4 text-sm text-gray-500">{inq.service || "-"}</td>
                        <td className="py-4 text-sm text-gray-500">{formatDate(inq.createdAt)}</td>
                        <td className="py-4">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            inq.status === "new" ? "bg-orange-50 text-orange-600" :
                            inq.status === "resolved" ? "bg-green-50 text-green-600" :
                            "bg-blue-50 text-blue-600"
                          }`}>
                            {inq.status === "new" ? "신규" : inq.status === "resolved" ? "완료" : "처리중"}
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => setSelectedInquiry(inq)}
                              className="p-1.5 text-gray-400 hover:text-[#2d6a4f] transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {inquiries.length === 0 && <p className="text-sm text-gray-400 py-8 text-center">문의 내역 없음</p>}
              </div>
            </div>

            {/* Detail */}
            {selectedInquiry && (
              <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-base font-bold text-gray-900">문의 상세</h3>
                  <button onClick={() => setSelectedInquiry(null)} className="text-gray-400 hover:text-gray-600">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "이름", value: selectedInquiry.name },
                    { label: "이메일", value: selectedInquiry.email },
                    { label: "연락처", value: selectedInquiry.phone || "-" },
                    { label: "업체명", value: selectedInquiry.company || "-" },
                    { label: "서비스", value: selectedInquiry.service || "-" },
                    { label: "접수일", value: formatDate(selectedInquiry.createdAt) },
                  ].map((item, i) => (
                    <div key={i}>
                      <p className="text-xs text-gray-400 mb-1">{item.label}</p>
                      <p className="text-sm text-gray-800">{item.value}</p>
                    </div>
                  ))}

                  <div>
                    <p className="text-xs text-gray-400 mb-1">문의 내용</p>
                    <p className="text-sm text-gray-800 whitespace-pre-wrap bg-gray-50 rounded-xl p-4">
                      {selectedInquiry.message}
                    </p>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={() => handleInquiryStatus(selectedInquiry.id, "in_progress")}
                      className="flex-1 py-2.5 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                    >
                      처리중
                    </button>
                    <button
                      onClick={() => handleInquiryStatus(selectedInquiry.id, "resolved")}
                      className="flex-1 py-2.5 text-sm font-medium text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-xl transition-colors"
                    >
                      완료
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Subscriptions ── */}
        {tab === "subscriptions" && (
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">구독/신청 목록</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">플랜</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">가격</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">상태</th>
                    <th className="text-left text-xs font-medium text-gray-400 pb-3">신청일</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((s) => (
                    <tr key={s.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-4 text-sm font-medium text-gray-800">
                        {s.plan === "basic" ? "기본" : s.plan === "pro" ? "프로" : s.plan}
                      </td>
                      <td className="py-4 text-sm text-gray-600">
                        {s.price === 0 ? "무료" : s.price.toLocaleString() + "원"}
                      </td>
                      <td className="py-4">
                        <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-green-50 text-green-600">
                          {s.status === "active" ? "활성" : s.status}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-gray-500">{formatDate(s.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {subscriptions.length === 0 && <p className="text-sm text-gray-400 py-8 text-center">구독 데이터 없음</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
