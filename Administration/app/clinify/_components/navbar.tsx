"use client";
import { usePathname } from "next/navigation"
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import logo from "@/public/Picsart_25-11-23_21-40-53-171.png";
import { useRouter } from "next/navigation";
import Link from "next/link"

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
 const links = [
    { name: "Calendar", href: "/clinify/calendar" },
    { name: "Dashboard", href: "/clinify/dashboard" },
        { name: "Settings", href: "/clinify/settings" }

  ]

  return (
    <nav className="bg-white border-gray-200 shadow-sm">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-2">
        <a
          href="/home"
          className="flex items-center gap-2 text-main text-2xl font-bold"
        >
          <Image
            src={logo}
            alt="Clinic Logo"
            className="w-15 h-15 bg-transparent"
          />
          Clinify
        </a>
    <div style={{
      position: "relative",
      display: "flex",
      gap: "2rem"
    }}>

      {links.map(link => {
        const isActive = pathname === link.href

        return (
          <Link
            key={link.name}
            href={link.href}
            style={{
              position: "relative",
              padding: "10px 0",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: isActive ? 600 : 500,
              color: isActive ? "#11A4D4" : "#0c2a36",
              transition: "all 0.2s"
            }}
          >
            {link.name}

            {/* {isActive && (
              <span style={{
                position: "absolute",
                bottom: "-2px",
                left: 0,
                width: "100%",
                height: "3px",
                background: "#11A4D4",
                borderRadius: "2px",
                transition: "all 0.3s ease"
              }} />
            )} */}
          </Link>
        )
      })}
    </div>

        <button
          onClick={async () => {
            await signOut({ callbackUrl: "/auth/login" });
            
          }}
          className="px-4 py-2 bg-main text-white rounded-lg"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}