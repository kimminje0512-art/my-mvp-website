"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { auth, db } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import {
  collection,
  query,
  where,
  getDocs,
  orderBy,
  doc,
  getDoc,
} from "firebase/firestore";
import {
  UserCircle,
  Mail,
  Calendar,
  CreditCard,
  LogOut,
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

interface PaymentRecord {
  id: string;
  orderName: string;
  amount: number;
  status: string;
  method: string;
  createdAt: { seconds: number } | null;
}

interface UserProfile {
  displayName?: string;
  email?: string;
  role?: string;
  createdAt?: { seconds: number } | null;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        router.push("/login");
        return;
      }
      setUser(firebaseUser);

      // Fetch user profile from Firestore
      try {
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        }
      } catch (err) {
        console.error("프로필 조회 실패:", err);
      }

      // Fetch payment history
      try {
        const q = query(
          collection(db, "payments"),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(q);
        const records: PaymentRecord[] = [];
        snapshot.forEach((doc) => {
          records.push({ id: doc.id, ...doc.data() } as PaymentRecord);
        });
        setPayments(records);
      } catch (err) {
        console.error("결제 내역 조회 실패:", err);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="w-10 h-10 border-2 border-white/10 border-t-[#40916c] rounded-full animate-spin" />
      </div>
    );
  }

  const formatDate = (timestamp: { seconds: number } | null) => {
    if (!timestamp) return "-";
    return new Date(timestamp.seconds * 1000).toLocaleDateString("ko-KR");
  };

  return (
    <div className="pt-20 min-h-screen bg-[#f0f2f5]">
      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-2">
              <ArrowLeft className="w-4 h-4" /> 홈으로
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">
              안녕하세요, {user?.displayName || profile?.displayName || "회원"}님
            </h1>
            <p className="text-gray-500 text-sm mt-1">마이페이지에서 정보를 확인하세요</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-600 bg-white hover:bg-gray-50 rounded-xl border border-gray-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            로그아웃
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-[#2d6a4f]/10 flex items-center justify-center mx-auto mb-4">
                {user?.photoURL ? (
                  <Image
                    src={user.photoURL}
                    alt="프로필"
                    width={80}
                    height={80}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                ) : (
                  <UserCircle className="w-10 h-10 text-[#2d6a4f]" />
                )}
              </div>
              <h2 className="text-lg font-bold text-gray-900">
                {user?.displayName || profile?.displayName || "회원"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">{user?.email}</p>
              <span className="inline-block mt-3 px-3 py-1 text-xs font-medium text-[#2d6a4f] bg-[#2d6a4f]/10 rounded-full">
                {profile?.role === "admin" ? "관리자" : "일반 회원"}
              </span>
            </div>

            <hr className="my-6 border-gray-100" />

            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">이메일</p>
                  <p className="text-sm text-gray-700">{user?.email}</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">가입일</p>
                  <p className="text-sm text-gray-700">
                    {profile?.createdAt ? formatDate(profile.createdAt) : user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString("ko-KR") : "-"}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">총 결제 건수</p>
                  <p className="text-sm text-gray-700">{payments.length}건</p>
                </div>
              </li>
            </ul>

            {profile?.role === "admin" && (
              <Link
                href="/admin"
                className="mt-6 block w-full text-center py-2.5 text-sm font-medium text-white bg-[#2d6a4f] hover:bg-[#40916c] rounded-xl transition-colors"
              >
                관리자 페이지
              </Link>
            )}
          </div>

          {/* Payment History */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">결제 내역</h2>
                <p className="text-xs text-gray-400 mt-1">최근 결제 기록</p>
              </div>
              <span className="text-2xl font-black text-[#2d6a4f]">{payments.length}건</span>
            </div>

            {payments.length === 0 ? (
              <div className="text-center py-16">
                <CreditCard className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400">결제 내역이 없습니다</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">주문명</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">날짜</th>
                      <th className="text-left text-xs font-medium text-gray-400 pb-3">상태</th>
                      <th className="text-right text-xs font-medium text-gray-400 pb-3">금액</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((p) => (
                      <tr key={p.id} className="border-b border-gray-50 last:border-0">
                        <td className="py-4">
                          <p className="text-sm font-medium text-gray-800">{p.orderName || "-"}</p>
                          <p className="text-xs text-gray-400">{p.method || "카드"}</p>
                        </td>
                        <td className="py-4">
                          <div className="flex items-center gap-1.5 text-sm text-gray-600">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            {formatDate(p.createdAt)}
                          </div>
                        </td>
                        <td className="py-4">
                          {p.status === "DONE" ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-green-700 bg-green-50 rounded-full">
                              <CheckCircle className="w-3 h-3" /> 완료
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-700 bg-red-50 rounded-full">
                              <XCircle className="w-3 h-3" /> {p.status}
                            </span>
                          )}
                        </td>
                        <td className="py-4 text-right">
                          <span className="text-sm font-bold text-gray-900">
                            {(p.amount || 0).toLocaleString()}원
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
