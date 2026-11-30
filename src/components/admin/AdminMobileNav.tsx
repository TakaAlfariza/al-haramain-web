"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  Tags,
  Package,
  Gift,
  Image as ImageIcon,
  MessageSquare,
  PhoneCall,
  LogOut,
  User,
  Users,
} from "lucide-react";
import { logoutAdmin } from "@/lib/actions/auth";

interface AdminMobileNavProps {
  session: {
    name?: string;
    email?: string;
    role?: string;
    isDemo?: boolean;
  } | null;
}

export default function AdminMobileNav({ session }: AdminMobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isAdmin = session?.role === "admin";

  // Tutup sidebar mobile otomatis saat rute berpindah
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Kategori Produk", href: "/admin/kategori", icon: Tags },
    { label: "Katalog Produk", href: "/admin/produk", icon: Package },
    { label: "Paket Parsel", href: "/admin/parsel", icon: Gift },
    { label: "Galeri Foto", href: "/admin/galeri", icon: ImageIcon },
    { label: "Testimoni", href: "/admin/testimoni", icon: MessageSquare },
    { label: "Kontak & Lokasi", href: "/admin/kontak", icon: PhoneCall },
  ];

  const adminOnlyItems = isAdmin
    ? [
        { label: "Kelola Pengguna", href: "/admin/users", icon: Users },
        { label: "Profil Saya", href: "/admin/profil", icon: User },
      ]
    : [];

  return (
    <>
      {/* Tombol Hamburger (Khusus Layar HP / Mobile) */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Buka Menu Navigasi"
        className="md:hidden p-2 rounded-xl text-[#554536] hover:bg-[#F6F0E6] bg-white border border-[#DCCBB1] transition active:scale-95 flex items-center justify-center shadow-xs"
      >
        <Menu className="w-5 h-5 text-[#8C6F3F]" />
      </button>

      {/* Backdrop Gelap (z-[60] di bawah drawer agar drawer tidak tertutup atau transparan) */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-[60] md:hidden animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      {/* Panel Drawer Sidebar Mobile (z-[70], 100% Solid Putih, Tinggi Penuh Responsif) */}
      <aside
        style={{ backgroundColor: "#FFFFFF" }}
        className={`fixed top-0 bottom-0 left-0 w-80 max-w-[88vw] h-[100dvh] min-h-screen bg-white text-[#554536] z-[70] md:hidden flex flex-col border-r border-[#DCCBB1] shadow-2xl transition-transform duration-300 ease-in-out overscroll-contain ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header: Nama Toko & Tombol Tutup */}
        <div className="px-4 py-3.5 border-b border-[#DCCBB1]/60 flex items-center justify-between bg-[#FAF7F2] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#B89A68] to-[#8C6F3F] flex items-center justify-center text-white font-bold text-sm shadow-xs">
              ح
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-[#554536] block leading-tight">
                AL HARAMAIN
              </span>
              <span className="text-[9px] text-[#867362] font-semibold uppercase tracking-wider block">
                CMS Administrator
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-[#867362] hover:text-[#554536] hover:bg-stone-200/50 rounded-lg transition"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Daftar Fitur Lengkap (Ukuran Proporsional & Pas di Layar Smartphone) */}
        <div className="flex-1 min-h-0 overflow-y-auto px-3 py-3 space-y-1 bg-white overscroll-contain">
          <div className="px-2 pb-1">
            <span className="text-[9px] font-bold text-[#867362] uppercase tracking-wider block">
              Menu Utama
            </span>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#B89A68] text-white shadow-xs font-bold"
                    : "text-[#554536] hover:bg-[#F6F0E6] hover:text-[#B89A68]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? "text-white" : "text-[#867362]"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}

          {/* Pengaturan Akun (Khusus Admin: Kelola Pengguna & Profil Saya) */}
          {adminOnlyItems.length > 0 && (
            <>
              <div className="pt-2.5 mt-2 border-t border-[#F6F0E6] px-2 pb-1">
                <span className="text-[9px] font-bold text-[#867362] uppercase tracking-wider block">
                  Pengaturan Akun
                </span>
              </div>
              {adminOnlyItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                      isActive
                        ? "bg-[#B89A68] text-white shadow-xs font-bold"
                        : "text-[#554536] hover:bg-[#F6F0E6] hover:text-[#B89A68]"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        isActive ? "text-white" : "text-[#867362]"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </>
          )}
        </div>

        {/* Footer Sidebar Mobile: Profil & Logout (Solid & Bersih Tanpa Lihat Web Publik) */}
        <div className="p-3 border-t border-[#DCCBB1]/60 space-y-2 bg-[#FAF7F2] flex-shrink-0">
          <div className="px-2.5 py-1.5 text-xs bg-white rounded-xl border border-[#DCCBB1]/50 shadow-2xs">
            <span className="text-[9px] text-[#867362] block">Masuk sebagai:</span>
            <span className="font-bold text-[#554536] text-[11px] truncate block">
              {session?.name || session?.email || "admin@alharamain.id"}
            </span>
            <span className="text-[9px] bg-[#B89A68]/15 text-[#8C6F3F] font-bold px-1.5 py-0.2 rounded uppercase mt-0.5 inline-block">
              Role: {session?.role || "admin"}
            </span>
          </div>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 bg-white border border-red-200/80 rounded-xl transition shadow-2xs active:scale-98"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar (Logout)
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
