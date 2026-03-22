import Image from "next/image";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a]">
      <Image
        src="/boseong-logo.png"
        alt="보성유지바이오"
        width={140}
        height={40}
        className="h-8 w-auto object-contain animate-pulse mb-4"
      />
      <div className="w-8 h-8 border-2 border-white/10 border-t-[#40916c] rounded-full animate-spin" />
    </div>
  );
}
