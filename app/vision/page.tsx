"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    Compass,
    Map,
    ShieldCheck,
    Scale,
    Globe,
    Flag,
    Lightbulb,
    Users,
    Gavel,
    History,
    Target,
    FileText,
    Star,
    Zap,
    CheckCircle2,
    Anchor
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, RevealGrid, RevealItem } from "@/components/ScrollReveal";

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const visionPillars = [
    {
        id: "second-republic",
        title: "দ্বিতীয় প্রজাতন্ত্র (Second Republic)",
        subtitle: "সাঙ্গবিধানিক স্বৈরাচার নির্মূল",
        icon: <Gavel className="text-emerald-500" size={32} />,
        color: "bg-emerald-50",
        description: "বর্তমান সংবিধান সংশোধন নয়, বরং আমূল পরিবর্তনের মাধ্যমে একটি গণপরিষদ (Constituent Assembly) গঠন করা, যা ফ্যাসিবাদী কাঠামোর চিরস্থায়ী অবসান ঘটাবে।",
        points: [
            "বিপ্লবী ম্যান্ডেটের ভিত্তিতে গণপরিষদ গঠন",
            "ক্ষমতার বিকেন্দ্রীকরণ ও জবাবদিহিতা নিশ্চিতকরণ",
            "দলমত নির্বিশেষে নাগরিক অধিকার সুরক্ষা",
            "ফ্যাসিবাদী আইনের স্থায়ী বিলোপ"
        ]
    },
    {
        id: "harmony-politics",
        title: "জাতীয় সমঝোতার রজনীতি (Politics of Harmony)",
        subtitle: "সংস্কৃতি ও মূল্যবোধের সুরক্ষা",
        icon: <Users className="text-blue-500" size={32} />,
        color: "bg-blue-50",
        description: "তোষণমূলক সেক্যুলারবাদ এবং ইসলামবিদ্বেষী রাজনীতির বিপরীতে এমন এক সামাজিক কাঠামো তৈরি করা যা ধর্মীয় মূল্যবোধের প্রতি শ্রদ্ধাশীল এবং ইনক্লুসিভ।",
        points: [
            "ইসলামবিদ্বেষ ও সাংস্কৃতিক হেজিমনি নির্মূল",
            "বাংলাদেশপন্থা (Bangladeshpontha) মূলমন্ত্র",
            "উত্তরাধিকার ও নারী অধিকারের আধুনিক রূপরেখা",
            "গোষ্ঠীগত সংঘাতের অবসান ও সংহতি"
        ]
    },
    {
        id: "sov-doctrine",
        title: "সেভেন সিস্টার্স ও সার্বভৌমত্ব",
        subtitle: "বৈদেশিক নীতি ও ভৌগোলিক নিরাপত্তা",
        icon: <Globe className="text-purple-500" size={32} />,
        color: "bg-purple-50",
        description: "ভারতের 'সেভেন সিস্টার্স' অঞ্চলকে ঘিরে এমন এক প্রতিরক্ষা ও বিদেশ নীতি গ্রহণ করা যা বাংলাদেশের সার্বভৌমত্বকে আঞ্চলিক আধিপত্যের ঊর্ধ্বে রাখবে।",
        points: [
            "আঞ্চলিক তোষণমুক্ত স্বাধীন পররাষ্ট্রনীতি",
            "সীমান্ত সুরক্ষা ও নাগরিক অধিকার নিশ্চিতকরণ",
            "দক্ষিণ এশিয়ায় বাংলাদেশের নেতৃত্ব প্রদান",
            "ভৌগোলিক ও ডিজিটাল সার্বভৌমত্ব"
        ]
    },
    {
        id: "local-dev",
        title: "দেবিদ্বার মডেল (Debidwar Transformation)",
        subtitle: "স্থানীয় সুশাসন ও দুর্নীতি মুক্তি",
        icon: <Target className="text-orange-500" size={32} />,
        color: "bg-orange-50",
        description: "দেবিদ্বারকে একটি মাদক সম্রাট ও চাঁদাবাজমুক্ত জনপদ হিসেবে গড়ে তোলা, যা সারা বাংলাদেশের জন্য স্থানীয় উন্নয়নের একটি পাইলট মডেল হবে।",
        points: [
            "মাদক সিন্ডিকেট ও চাঁদাবাজি রুখে দেওয়া",
            "তরুণদের কারিগরি শিক্ষা ও কর্মসংস্থান",
            "কৃষি ও মৎস্য সম্পদের আধুনিকায়ন",
            "উন্মুক্ত ও ডিজিটাল জনপ্রশাসন"
        ]
    }
];

export default function Vision() {
    return (
        <main className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white font-sans overflow-x-hidden">
            <Navbar />

            {/* Hero Section - Elite Progressive UI */}
            <section className="relative pt-44 pb-32 px-6 overflow-hidden">
                {/* Abstract Background Blur */}
                <div className="absolute top-20 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px] rounded-full -z-10" />
                <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-blue-500/5 blur-[120px] rounded-full -z-10" />

                <div className="max-w-7xl mx-auto relative">
                    <ScrollReveal className="text-center max-w-4xl mx-auto mb-20">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 border border-emerald-100 italic">
                            <Star size={12} className="animate-spin-slow" /> জুলাই চার্টার ২০২৫
                        </div>
                        <h1 className="font-display text-5xl md:text-8xl font-bold text-slate-950 mb-8 leading-[0.95] tracking-tighter">
                            একটি নতুন <br /> সামাজিক চুক্তি।
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed font-display">
                            আমরা এমন এক বাংলাদেশের স্বপ্ন দেখি যেখানে ক্ষমতা কেবল ৫ বছরের ভোটদানে সীমাবদ্ধ নয়, বরং প্রতিটি নাগরিক রাষ্ট্রের সার্বভৌমত্বে অংশীদার হবে।
                        </p>
                    </ScrollReveal>

                    {/* Pillars Grid */}
                    <RevealGrid className="grid md:grid-cols-2 gap-8">
                        {visionPillars.map((pillar) => (
                            <RevealItem key={pillar.id} className={`${pillar.color} p-10 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group relative overflow-hidden h-full`}>
                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 transition-transform">
                                        {pillar.icon}
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">{pillar.subtitle}</p>
                                    <h3 className="font-display text-3xl font-bold text-slate-950 mb-6">{pillar.title}</h3>
                                    <p className="text-slate-600 mb-8 leading-relaxed font-sans text-sm">{pillar.description}</p>

                                    <div className="space-y-4 pt-8 border-t border-slate-200/50">
                                        {pillar.points.map((point, i) => (
                                            <div key={i} className="flex items-center gap-3 text-xs font-bold text-slate-700 tracking-tight">
                                                <div className="w-1 h-1 bg-slate-900 rounded-full" />
                                                {point}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="absolute -right-20 -bottom-20 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                                    {pillar.icon && <div className="scale-[8]">{pillar.icon}</div>}
                                </div>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </div>
            </section>

            {/* The Mega Goal - July Charter Highlight */}
            <section className="py-32 px-6 bg-slate-950 text-white relative overflow-hidden">
                {/* Animated Background Gradients */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full animate-pulse" />

                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <Flag size={64} className="mx-auto mb-12 text-emerald-400" />
                    <h2 className="font-display text-5xl md:text-7xl font-bold mb-10 leading-[0.9] tracking-tighter">জুলাই চার্টার ২০২৫</h2>
                    <p className="text-xl md:text-2xl text-slate-400 font-sans leading-relaxed mb-16 max-w-3xl mx-auto">
                        এই চার্টার কেবল একটি দলীয় দলিল নয়, বরং এটি রাষ্ট্রের ৮৪টি প্রশাসনিক ও বিচার বিভাগীয় সংস্কারের একটি সুনির্দিষ্ট রূপরেখা।
                    </p>

                    <div className="inline-flex flex-wrap justify-center gap-8">
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-display font-bold text-emerald-400">৮৪</span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">সুনির্দিষ্ট প্রস্তাবনা</span>
                        </div>
                        <div className="w-[1px] h-12 bg-slate-800" />
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-display font-bold text-emerald-400">১ম</span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">জেন-জেড ম্যান্ডেট</span>
                        </div>
                        <div className="w-[1px] h-12 bg-slate-800" />
                        <div className="flex flex-col items-center">
                            <span className="text-4xl font-display font-bold text-emerald-400">১০০%</span>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">নাগরিক অংশগ্রহণ</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action - Join the Vision */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto bg-slate-900 p-12 lg:p-32 relative overflow-hidden rounded-sm">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/10 -skew-x-12 translate-x-20" />

                    <div className="max-w-2xl relative z-10">
                        <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                            আপনি কি এই <br /> নতুন বাংলাদেশের অংশীদ্বার?
                        </h2>
                        <p className="text-slate-400 font-sans text-lg mb-12 leading-relaxed">
                            আপনার মেধা ও শ্রম দিয়ে হাসনাত আবদুল্লাহর ভিশনকে বাস্তবে রূপদান করতে এবং একটি বৈষম্যহীন সমাজ বিনির্মাণ করতে আমাদের সাথে যুক্ত হন।
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <button className="px-8 py-4 bg-emerald-500 text-white font-bold text-sm tracking-widest uppercase hover:bg-emerald-400 transition-colors">
                                যুক্ত হোন
                            </button>
                            <button className="px-8 py-4 border border-slate-700 text-white font-bold text-sm tracking-widest uppercase hover:bg-slate-800 transition-colors">
                                চার্টারটি পড়ুন
                            </button>
                        </div>
                    </div>

                    <Anchor size={300} className="absolute -bottom-20 -right-20 text-white opacity-[0.03] rotate-12" />
                </div>
            </section>

            {/* Simplified Footer */}
            <footer className="py-20 px-6 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto text-center space-y-8">
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">হাসনাত আবদুল্লাহর কার্যালয় • ২০২৬</div>
                    <p className="text-xs text-slate-500 font-sans max-w-lg mx-auto leading-relaxed">
                        এই ভিশনটি কোনো রাজনৈতিক উচ্চাকাঙ্ক্ষা নয়, বরং এটি ১৬০০ শহীদের আমানত।
                    </p>
                </div>
            </footer>
        </main>
    );
}
