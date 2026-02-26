"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import Link from "next/link";

const navItems = [
    { id: "home", label: "প্রচ্ছদ", href: "/#home" },
    { id: "about", label: "জীবনী", href: "/about" },
    { id: "work", label: "কর্মকাণ্ড", href: "/work" },
    { id: "vision", label: "ভিশন", href: "/vision" },
    { id: "desk", label: "জনসংযোগ", href: "/desk" }
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled
                ? "bg-white/95 backdrop-blur-md py-4 border-slate-200 shadow-sm"
                : "bg-transparent py-6 border-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

                {/* Brand */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative h-12 w-12 shrink-0">
                        <Image
                            src="/hasnat_logo.png"
                            alt="হাসনাত আবদুল্লাহ"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                    <span className="font-display text-xl md:text-2xl font-bold tracking-tighter text-slate-950 group-hover:text-emerald-600 transition-colors">
                        হাসনাত-আবদুল্লাহ
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-10">
                    {navItems.map((item) => (
                        <Link
                            key={item.id}
                            href={item.href}
                            className="text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors py-2 relative group"
                        >
                            {item.label}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-slate-900 transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* Right Action */}
                <div className="hidden md:flex items-center gap-4">
                    <Link href="/vision" className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-colors mr-2">
                        জুলাই চার্টার
                    </Link>
                    <Link href="/desk" className="bg-slate-900 text-white px-6 py-2.5 text-sm font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 group">
                        সিটিজেন ডেস্ক
                        <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-slate-900"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Premium Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] md:hidden"
                    >
                        {/* Backdrop Blur Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
                        />

                        {/* Menu Drawer */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute top-0 right-0 w-[85%] max-w-sm h-full bg-white shadow-2xl flex flex-col"
                        >
                            {/* Drawer Header */}
                            <div className="p-8 flex items-center justify-between border-b border-slate-50">
                                <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                                    <div className="relative h-10 w-10 shrink-0">
                                        <Image
                                            src="/hasnat_logo.png"
                                            alt="Logo"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                    <span className="font-display text-lg font-bold tracking-tighter text-slate-950">
                                        হাসনাত আবদুল্লাহ
                                    </span>
                                </Link>
                                <button
                                    onClick={() => setMobileOpen(false)}
                                    className="p-2 bg-slate-50 rounded-full text-slate-900"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Nav Links */}
                            <div className="flex-1 overflow-y-auto p-8 space-y-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">মেনু</p>
                                    {navItems.map((item, i) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 + i * 0.1 }}
                                        >
                                            <Link
                                                href={item.href}
                                                onClick={() => setMobileOpen(false)}
                                                className="flex items-center justify-between py-4 group"
                                            >
                                                <span className="text-2xl font-display font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                                                    {item.label}
                                                </span>
                                                <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-500 transition-all group-hover:translate-x-1" />
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="pt-10 space-y-8">
                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">দ্রুত যোগাযোগ</p>
                                        <Link
                                            href="/desk"
                                            onClick={() => setMobileOpen(false)}
                                            className="block p-4 bg-slate-900 text-white rounded-sm text-center font-bold text-sm tracking-widest uppercase"
                                        >
                                            সিটিজেন ডেস্ক
                                        </Link>
                                    </div>

                                    <div>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">সামাজিক মাধ্যম</p>
                                        <div className="flex gap-4">
                                            {["Facebook", "X", "YouTube"].map((social) => (
                                                <a
                                                    key={social}
                                                    href="#"
                                                    className="w-10 h-10 bg-slate-50 flex items-center justify-center rounded-sm text-[10px] font-bold text-slate-600 hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                                                >
                                                    {social[0]}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Drawer Footer */}
                            <div className="p-8 border-t border-slate-50 bg-slate-50/50">
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                                    © ২০২৬ হাসনাত আবদুল্লাহর কার্যালয়। <br /> সেভেন সিস্টার্স ডকট্রিন ও বাংলাদেশপন্থা।
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
