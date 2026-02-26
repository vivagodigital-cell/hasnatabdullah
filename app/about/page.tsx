"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    History,
    GraduationCap,
    BookOpen,
    Users,
    Scale,
    ShieldCheck,
    MapPin,
    Calendar,
    Globe,
    Star,
    Award,
    ChevronRight,
    TrendingDown,
    Lock,
    Zap,
    ShieldAlert,
    Sword,
    Flag
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, RevealGrid, RevealItem } from "@/components/ScrollReveal";

export default function About() {
    return (
        <main className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white font-sans overflow-x-hidden">
            <Navbar />

            {/* Hero Section - Cinematic Modern Editorial Approach */}
            <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 px-6 overflow-hidden bg-white">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10" />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] -z-10 w-full">
                    <h1 className="text-[25vw] font-display font-black leading-none text-center text-slate-950">
                        ভ্যানগার্ড
                    </h1>
                </div>

                <div className="max-w-7xl mx-auto w-full relative">
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

                        {/* Image Portfolio Side - Left Side for a change */}
                        <div className="w-full lg:w-5/12 order-1">
                            <motion.div
                                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                                className="relative group"
                            >
                                {/* Decorative Solid Block */}
                                <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
                                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-slate-100 rounded-full blur-3xl" />

                                {/* The Main Frame */}
                                <div className="relative aspect-[4/5] bg-slate-950 overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.25)] rounded-sm">
                                    <Image
                                        src="/hasnat.png"
                                        alt="হাসনাত আবদুল্লাহ"
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                        priority
                                    />

                                    {/* Floating Identity Card inside photo */}
                                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-950 to-transparent">
                                        <div className="border-l-2 border-emerald-500 pl-4">
                                            <p className="text-emerald-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-1">সংসদ সদস্য</p>
                                            <p className="text-white font-display text-xl font-bold tracking-tight">কুমিল্লা-৪ (দেবিদ্বার)</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Vertical Text - Left side */}
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 -rotate-90 hidden xl:block">
                                    <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-300 whitespace-nowrap">
                                        NATIONAL CITIZEN PARTY • NCP
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Content Side - Right Side */}
                        <div className="w-full lg:w-7/12 order-2">
                            <ScrollReveal className="space-y-10">
                                <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">বিপ্লবী প্রোফাইল ২০২৬</span>
                                </div>

                                <h1 className="font-display text-6xl md:text-9xl font-bold text-slate-950 leading-[0.85] mb-8 tracking-tighter">
                                    দ্য <br /> ভ্যানগার্ড।
                                </h1>

                                <p className="text-2xl md:text-3xl text-slate-600 font-light leading-relaxed mb-12 font-display">
                                    একটি সিস্টেমিক পরিবর্তনের লড়াই এবং <br className="hidden md:block" />
                                    <span className="text-slate-950 font-bold">নতুন বাংলাদেশের</span> রূপরেখা।
                                </p>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-12 border-t border-slate-100">
                                    {[
                                        { label: "জন্ম", val: "১৯৯৮" },
                                        { label: "আন্দোলন", val: "জুলাই বিপ্লব" },
                                        { label: "ম্যান্ডেট", val: "জাতীয়" }
                                    ].map((stat, i) => (
                                        <div key={i}>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">{stat.label}</p>
                                            <p className="text-2xl font-display font-bold text-slate-950">{stat.val}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Enhanced Stats Row */}
                                <div className="mt-16 flex flex-wrap gap-x-16 gap-y-8">
                                    <div className="relative">
                                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">জন্ম তারিখ</p>
                                        <p className="font-bold text-slate-950 text-xl border-b-2 border-emerald-500/10 pb-1">২৮ ফেব্রুয়ারি, ১৯৯৮</p>
                                    </div>
                                    <div className="relative">
                                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">ম্যান্ডেট</p>
                                        <p className="font-bold text-slate-950 text-xl border-b-2 border-emerald-500/10 pb-1">১৬৬,৫৮৩ ভোট</p>
                                    </div>
                                    <div className="relative">
                                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">আসন</p>
                                        <p className="font-bold text-slate-950 text-xl border-b-2 border-emerald-500/10 pb-1">কুমিল্লা-৪</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chapter 1: Background Context */}
            <section className="py-32 px-6">
                <ScrollReveal className="max-w-4xl mx-auto">
                    <div className="section-label">অধ্যায় ১: ঐতিহাসিক প্রেক্ষাপট</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-950 mb-12 italic leading-tight">ঐতিহাসিক ও সামষ্টিক অর্থনৈতিক প্রেক্ষাপট (২০০৯-২০২৪)</h2>

                    <div className="prose prose-slate prose-lg max-w-none font-sans text-slate-600 space-y-8">
                        <p>
                            ২০২৪ সালের জুলাই অভ্যুত্থানের পটভূমি তৈরি হয়েছিল সাবেক প্রধানমন্ত্রী শেখ হাসিনার নেতৃত্বে আওয়ামী লীগের টানা ১৫ বছরের শাসনামলে। ২০০৯ থেকে ক্ষমতাচ্যুতির আগ পর্যন্ত রাষ্ট্রযন্ত্রের চরম কেন্দ্রীয়করণ, বিরোধী দল দমন, সংবাদপত্রের স্বাধীনতা খর্ব এবং ডিবি ও র‍্যাবের মতো রাষ্ট্রীয় বাহিনীকে ব্যবহার করে রাজনৈতিক ভিন্নমত দমনের এক সংস্কৃতি গড়ে উঠেছিল।
                        </p>
                        <p>
                            আওয়ামী লীগের শাসনামলের প্রথম দিকে অবকাঠামোগত উন্নয়ন ও অর্থনৈতিক প্রবৃদ্ধি লক্ষ্য করা গেলেও, শেষার্ধে বিশ্ব সরবরাহ শৃঙ্খলে বিঘ্ন, অর্থ পাচার এবং পদ্ধতিগত দুর্নীতির কারণে অর্থনীতির চাকা স্থবির হয়ে পড়ে। উচ্চ মুদ্রাস্ফীতি এবং টাকার অবমূল্যায়নের ফলে সাধারণ মানুষের প্রকৃত আয় মারাত্মকভাবে কমে যায়। বৈদেশিক মুদ্রার রিজার্ভ হ্রাস পাওয়ায় আমদানি সীমিত করতে হয়, যা শিল্প উৎপাদনকেও বাধাগ্রস্ত করে।
                        </p>
                        <div className="bg-slate-50 p-8 border-l-4 border-slate-900 my-10">
                            <TrendingDown className="text-slate-900 mb-4" size={32} />
                            <p className="italic text-slate-900 font-bold mb-2">অর্থনৈতিক অবনতি ও তরুণ সমাজ</p>
                            <p className="text-sm font-sans">
                                এই অর্থনৈতিক সংকট তরুণ সমাজকে সবচেয়ে বেশি আঘাত করে। তরুণদের বিশাল সংখ্যাধিক্য সত্ত্বেও বেসরকারি খাতে মানসম্মত কর্মসংস্থান তৈরি করতে ব্যর্থ হয় রাষ্ট্র। ফলে সরকারি চাকরি হয়ে দাঁড়ায় লক্ষ লক্ষ গ্র্যাজুয়েটের একমাত্র লক্ষ্য। এই প্রতিযোগিতামূলক ও উদ্বেগজনক পরিস্থিতির মধ্যেই কোটা সংস্কার আন্দোলন দানা বাঁধে, যার নেতৃত্ব দেন হাসনাত আবদুল্লাহ।
                            </p>
                        </div>
                        <p>
                            ২০২৪ সালের বিপ্লবের বীজ মূলত তরুণদের এই অর্থনৈতিক বঞ্চনা এবং রাষ্ট্রযন্ত্রের স্বেচ্ছাচারিতার মধ্যেই নিহিত ছিল। হাসনাত আবদুল্লাহ কেবল এই অসন্তোষকে পুঁজি করেননি, বরং তিনি সাংগঠনিক দক্ষতা ও গণযোগাযোগের মাধ্যমে একে একটি সফল গণঅভ্যুত্থানে রূপান্তর করেন।
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* Chapter 2: Roots & Education */}
            <section className="py-32 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20">
                        <ScrollReveal>
                            <div className="section-label">অধ্যায় ২: শিকড় ও বুনিয়াদ</div>
                            <h2 className="font-display text-4xl font-bold text-slate-950 mb-8 leading-tight">শিকড় ও প্রাথমিক শিক্ষা জীবন</h2>
                            <div className="prose prose-slate prose-lg font-sans text-slate-600 space-y-6">
                                <p>
                                    মো. আবুল হাসনাত ১৯৯৮ সালের ২৮ ফেব্রুয়ারি কুমিল্লার দেবিদ্বার উপজেলায় জন্মগ্রহণ করেন। একটি মধ্যবিত্ত পরিবারে বড় হওয়া হাসনাতের বেড়ে ওঠার পরিবেশে ঐতিহ্যবাহী গ্রামীণ মূল্যবোধ এবং কঠোর একাডেমিক পরিশ্রমের সংমিশ্রণ ছিল। তার পিতা জালাল উদ্দিন এবং মাতা জাহানারা ইয়াসমিন তাকে সুশৃঙ্খল ও আদর্শিক পরিবেশে লালনপালন করেন।
                                </p>
                                <p>
                                    হাসনাতের বেড়ে ওঠা ২০২৪ সালের ছাত্র বিপ্লবীদের একটি সাধারণ প্রতিচ্ছবি—প্রান্তিক জনপদ থেকে রাজধানীতে এসে কর্মসংস্থানের ত্রুটিপূর্ণ ব্যবস্থার বিরুদ্ধে লড়াই করা এক লড়াকু তরুণ।
                                </p>
                                <p className="text-sm font-bold text-slate-950 italic">
                                    "২০২৬ সালের নির্বাচনী বিজয়ের পর তিনি যখন তার ছোটবেলার স্কুলে (দেবিদ্বার সরকারি রিয়াজ উদ্দিন পাইলট মডেল উচ্চ বিদ্যালয়) ফিরে যান এবং তার শিক্ষকদের জড়িয়ে ধরে আবেগাপ্লুত হন, সেই মুহূর্তটি এক গ্রামীণ কিশোরের জাতীয় নেতায় পরিণত হওয়ার এক শক্তিশালী প্রতীক হয়ে দাঁড়ায়।"
                                </p>
                            </div>
                        </ScrollReveal>

                        <RevealGrid className="space-y-8">
                            <RevealItem className="bg-white p-10 border border-slate-200">
                                <Users className="text-emerald-600 mb-6" size={32} />
                                <h3 className="font-display text-2xl font-bold mb-6">পারিবারিক তথ্য</h3>
                                <div className="space-y-4 font-sans uppercase tracking-widest text-[11px] font-bold text-slate-400">
                                    <div className="flex justify-between border-b pb-4 border-slate-100">
                                        <span>পিতা</span>
                                        <span className="text-slate-900 text-sm">জালাল উদ্দিন</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-4 border-slate-100">
                                        <span>মাতা</span>
                                        <span className="text-slate-900 text-sm">জাহানারা ইয়াসমিন</span>
                                    </div>
                                    <div className="flex justify-between border-b pb-4 border-slate-100">
                                        <span>স্ত্রী</span>
                                        <span className="text-slate-900 text-sm">সাবরিনা জাহান নুসরাত</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>সন্তান</span>
                                        <span className="text-slate-900 text-sm">হাম্মাদ আবদুল্লাহ হামজা</span>
                                    </div>
                                </div>
                            </RevealItem>

                            <RevealItem className="bg-slate-900 text-white p-10">
                                <GraduationCap className="text-emerald-400 mb-6" size={32} />
                                <h3 className="font-display text-2xl font-bold mb-6">একাডেমিক মাইলফলক</h3>
                                <div className="space-y-8">
                                    <div>
                                        <p className="text-[10px] text-emerald-400 uppercase tracking-[0.2em] font-bold mb-2">মাধ্যমিক (২০১৪)</p>
                                        <p className="font-bold leading-tight">দেবিদ্বার সরকারি রিয়াজ উদ্দিন মডেল উচ্চ বিদ্যালয়</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-emerald-400 uppercase tracking-[0.2em] font-bold mb-2">উচ্চ মাধ্যমিক</p>
                                        <p className="font-bold leading-tight">পরুয়ারা আবদুল মতিন খসরু কলেজ</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-emerald-400 uppercase tracking-[0.2em] font-bold mb-2">স্নাতক (২০১৬-১৭ সেশন)</p>
                                        <p className="font-bold leading-tight">ঢাকা বিশ্ববিদ্যালয় (ইংরেজি বিভাগ)</p>
                                    </div>
                                </div>
                            </RevealItem>
                        </RevealGrid>
                    </div>
                </div>
            </section>

            {/* Chapter 3: Pedagogy & Mass Communication */}
            <section className="py-32 px-6">
                <ScrollReveal className="max-w-4xl mx-auto">
                    <div className="section-label">অধ্যায় ৩: শিক্ষা ও গণযোগাযোগ</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-950 mb-12 leading-tight">একাডেমিক রূপান্তর এবং গণযোগাযোগের কৌশল</h2>

                    <div className="prose prose-slate prose-lg max-w-none font-sans text-slate-600 space-y-8">
                        <p>
                            ২০১৬-২০১৭ সেশনে হাসনাত আবদুল্লাহ ঢাকা বিশ্ববিদ্যালয়ের ইংরেজি বিভাগে ভর্তি হন। বিজ্ঞানের ছাত্র থেকে মানবিকের ছাত্র হিসেবে এই রূপান্তর ছিল তার মেধার এক অনন্য বহিঃপ্রকাশ। ইংরেজি সাহিত্য ও ভাষাবিজ্ঞান তাকে উত্তর-ঔপনিবেশিক ক্ষমতা কাঠামো এবং পদ্ধতিগত বৈষম্য বিশ্লেষণের এক শক্তিশালী হাতিয়ার এনে দেয়।
                        </p>
                        <p>
                            একই সময়ে হাসনাত একজন সফল অনলাইন শিক্ষক হিসেবেও আত্মপ্রকাশ করেন। তিনি ১০ মিনিট স্কুল (10 Minute School), স্কুল অব এক্সিলেন্স এবং ইজি এডুকেশনের মতো ডিজিটাল প্ল্যাটফর্মের মাধ্যমে দেশজুড়ে জনপ্রিয় হয়ে ওঠেন।
                        </p>
                        <RevealGrid className="grid md:grid-cols-2 gap-12 my-16">
                            <RevealItem className="p-8 bg-slate-50 border border-slate-100">
                                <BookOpen size={40} className="mb-6 text-slate-900" />
                                <h4 className="font-bold mb-2 text-slate-900">যোগাযোগের দক্ষতা</h4>
                                <p className="text-sm font-sans">জটিল গ্রামাটিক্যাল বিষয়গুলোকে সহজ ভাষায় মানুষের কাছে পৌঁছে দেওয়ার যে পারদর্শিতা তিনি অর্জন করেছিলেন, তা বিপ্লবের ময়দানে জনগণকে উদ্বুদ্ধ করার ক্ষেত্রে অমূল্য ভূমিকা পালন করে।</p>
                            </RevealItem>
                            <RevealItem className="p-8 bg-slate-50 border border-slate-100">
                                <Users size={40} className="mb-6 text-slate-900" />
                                <h4 className="font-bold mb-2 text-slate-900">ডিজিটাল জনসমর্থন</h4>
                                <p className="text-sm font-sans">ঐতিহ্যবাহী রাজনীতিবিদদের মতো হাসনাত কোনো আঞ্চলিক ক্ষমতা বলয়ের ওপর নির্ভর করেননি। বরং তিনি সারা দেশের হাজার হাজার শিক্ষার্থীর একটি নিজস্ব ডিজিটাল ফ্যানবেস গড়ে তোলেন।</p>
                            </RevealItem>
                        </RevealGrid>
                    </div>
                </ScrollReveal>
            </section>

            {/* Chapter 4: Revolutionary Crucible */}
            <section className="py-32 px-6 bg-slate-950 text-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-24 items-start">
                        <ScrollReveal className="sticky top-44">
                            <div className="section-label !text-emerald-500">অধ্যায় ৪: বিপ্লবের অনলশিখা</div>
                            <h2 className="font-display text-5xl md:text-6xl font-bold leading-tight mb-8">জুলাই অভ্যুত্থানের <br /> মূর্ত প্রতীক।</h2>
                            <div className="space-y-8 font-sans text-slate-400">
                                <div className="space-y-2">
                                    <p className="text-white font-bold text-xl">২০২২: রেজিস্ট্রার ভবন ধর্মঘট</p>
                                    <p className="text-sm leading-relaxed">ঢাকা বিশ্ববিদ্যালয়ের প্রশাসনিক ভবনে শিক্ষার্থীদের হয়রানি বন্ধ এবং অটোমেশনের দাবিতে আট দফা অনশন কর্মসূচি পালন করেন।</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-white font-bold text-xl">২০২৪: 'বাংলা ব্লকেড' ও বিপ্লব</p>
                                    <p className="text-sm leading-relaxed">বৈষম্যবিরোধী ছাত্র আন্দোলনের প্রধান সমন্বয়ক হিসেবে ৯ জুলাই ২০২৪-এ 'বাংলা ব্লকেড' কর্মসূচি হাতে নেন।</p>
                                </div>
                            </div>
                        </ScrollReveal>

                        <RevealGrid className="space-y-20 border-l border-slate-800 pl-12">
                            <RevealItem className="relative">
                                <div className="absolute -left-[54px] top-0 w-2 h-2 rounded-full bg-emerald-500" />
                                <h3 className="font-display text-2xl font-bold mb-6 italic text-emerald-400">"রাষ্ট্রীয় দমন ও ডিবি কার্যালয়ে বন্দীদশা"</h3>
                                <p className="text-slate-400 leading-relaxed font-sans prose prose-invert">জুলাই মাসের মাঝামাঝি তাকে ডিবি পুলিশ গ্রেপ্তার করে এবং কার্যালয়ে বন্দী করে রাখে। সেখানে তার ওপর শারীরিক ও মানসিক নির্যাতন চালানো হয়। কঠোর বন্দীদশার মধ্যেও তিনি দমে যাননি।</p>
                            </RevealItem>

                            <RevealItem className="relative">
                                <div className="absolute -left-[54px] top-0 w-2 h-2 rounded-full bg-emerald-500" />
                                <h3 className="font-display text-2xl font-bold mb-6 italic text-emerald-400">"৫ই আগস্ট: গণপ্রজাতন্ত্রের পতন"</h3>
                                <p className="text-slate-400 leading-relaxed font-sans prose prose-invert">৫ই আগস্ট ২০২৪-এ লক্ষ লক্ষ মানুষের গণভবন অভিমুখে যাত্রার মুখে শেখ হাসিনা পদত্যাগ করে দেশ ছেড়ে পালিয়ে যান। হাসনাত আবদুল্লাহ গর্বের সাথে ঘোষণা করেন: "নতুন বাংলাদেশের জন্ম ৫ই আগস্ট, ৮ই আগস্ট নয়।"</p>
                            </RevealItem>
                        </RevealGrid>
                    </div>
                </div>
            </section>

            {/* Chapter 5: Civil-Military Friction */}
            <section className="py-32 px-6">
                <ScrollReveal className="max-w-4xl mx-auto">
                    <div className="section-label">অধ্যায় ৫: রাষ্ট্র সংস্কার ও চ্যালেঞ্জ</div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-950 mb-12 italic leading-tight">সেনানিবাসের আলোচনা এবং 'গভীর রাষ্ট্র'-এর প্রস্তাব প্রত্যাখ্যান</h2>

                    <div className="prose prose-slate prose-lg max-w-none font-sans text-slate-600 space-y-8">
                        <p>
                            ১১ই মার্চ ২০২৫-এ হাসনাত আবদুল্লাহকে সেনানিবাসে উচ্চপদস্থ সেনা কর্মকর্তাদের সাথে আলোচনার জন্য আমন্ত্রণ জানানো হয়। তিনি সেখানে এক ঐতিহাসিক দৃঢ়তা প্রদর্শন করেন।
                        </p>
                        <div className="bg-emerald-50 p-10 border border-emerald-100 relative overflow-hidden">
                            <ShieldAlert className="absolute -right-10 -bottom-10 text-emerald-100 opacity-50" size={240} />
                            <p className="text-emerald-900 font-bold mb-4 flex items-center gap-2 italic">
                                <Sword size={20} /> "রাজনীতি থাকবে রাজনীতিকদের হাতে, বাহিনীর হাতে নয়।"
                            </p>
                            <p className="text-emerald-800 text-sm leading-relaxed relative z-10 font-bold font-sans">
                                হাসনাত স্পষ্টভাবে আসন ভাগাভাগির লোভনীয় প্রস্তাব এবং শেখ ফজলে নূর তাপস বা সাবের হোসেন চৌধুরীর মতো নেতাদের পুনর্বাসনের শর্ত প্রত্যাখ্যান করেন।
                            </p>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* Chapter 8: The 2026 Mandate */}
            <section className="py-32 px-6 bg-slate-50">
                <ScrollReveal className="max-w-4xl mx-auto text-center">
                    <div className="section-label mx-auto">বিপ্লবের ফসল ও ভবিষ্যৎ</div>
                    <h2 className="font-display text-5xl md:text-7xl font-bold text-slate-950 mb-12 leading-tight">কুমিল্লা-৪ এর ঐতিহাসিক রায়।</h2>
                    <RevealGrid className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        <RevealItem className="bg-white p-12 shadow-xl border border-slate-100">
                            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400 mb-4">মোট প্রাপ্ত ভোট</p>
                            <p className="text-6xl font-display font-bold text-slate-950">১,৬৬,৫৮৩</p>
                        </RevealItem>
                        <RevealItem className="bg-slate-900 p-12 shadow-xl text-white">
                            <p className="text-[10px] uppercase tracking-widest font-bold text-emerald-400 mb-4">জয়ের ব্যবধান</p>
                            <p className="text-6xl font-display font-bold text-white">১,১৬,০০০+</p>
                        </RevealItem>
                    </RevealGrid>
                </ScrollReveal>
            </section>

            {/* Conclusion */}
            <section className="py-32 px-6 bg-slate-950 text-white text-center">
                <ScrollReveal className="max-w-3xl mx-auto">
                    <Flag size={48} className="mx-auto mb-10 text-emerald-500" />
                    <h2 className="font-display text-4xl font-bold mb-8 italic text-slate-200">"তরুণদের ডিজিটাল শিক্ষার মাধ্যমে সংগঠিত করার ক্ষমতা এবং রাষ্ট্রের নিপীড়নের সামনে বুক চিতিয়ে দাঁড়ানোর সাহসই একটি জাতির ভাগ্য পরিবর্তন করতে পারে।"</h2>
                    <p className="text-slate-500 font-sans uppercase tracking-[0.3em] text-[10px] font-bold">— উপসংহার: দ্য ভ্যানগার্ড রিপোর্ট ২০২৬</p>
                </ScrollReveal>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-400 font-sans">
                        &copy; ২০২৬ হাসনাত আবদুল্লাহর কার্যালয়। সেভেন সিস্টার্স ডকট্রিন ও বাংলাদেশপন্থা।
                    </div>
                </div>
            </footer>
        </main>
    );
}
