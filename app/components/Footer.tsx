import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.06] py-6"
      style={{
        backdropFilter: "blur(4px) saturate(120%)",
        WebkitBackdropFilter: "blur(4px) saturate(120%)",
        background: "rgba(8,9,10,0.55)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-3 items-center">
        <Image
          src="/logo.svg"
          alt="AuClair by AiSound"
          width={90}
          height={27}
        />

        <div className="flex items-center justify-center gap-6 text-[#9CA3AF] text-xs">
          <Link
            href="/terms"
            className="underline underline-offset-2 hover:text-white transition-colors"
          >
            Terms of Service
          </Link>
          <Link
            href="/privacy"
            className="underline underline-offset-2 hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
        </div>

        <div className="text-[#9CA3AF] text-xs text-right">
          © {new Date().getFullYear()} AiSound, Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
