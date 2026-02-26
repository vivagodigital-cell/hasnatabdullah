"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    Briefcase,
    GraduationCap,
    Zap,
    Users,
    ShieldCheck,
    Scale,
    Globe,
    MapPin,
    Target,
    FileText,
    History,
    CheckCircle2,
    Lock,
    MessageSquare,
    BarChart3,
    Gavel
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, RevealGrid, RevealItem } from "@/components/ScrollReveal";

const workCategories = [
    {
        id: "parliament",
        title: "আইন প্রণয়ন ও সংসদীয় কাজ",
        subtitle: "জাতীয় সংসদ ও এলাকা উন্নয়ন (কুমিল্লা-৪)",
        icon: <Gavel className="text-emerald-500" size={32} />,
        color: "bg-emerald-50",
        description: "২০২৬ সালের সাধারণ নির্বাচনে কুমিল্লা-৪ আসন থেকে নির্বাচিত হওয়ার পর, হাসনাত আবদুল্লাহ সংসদীয় বিতর্কে এক অগ্রণী ভূমিকা পালন করছেন। তার মূল লক্ষ্য হলো জুলাই চার্টারের সুপারিশগুলো বাস্তবায়ন করা।",
        tasks: [
            "জুলাই চার্টার ২০২৫-এর ৮৪টি মূল সুপারিশ বাস্তবায়ন",
            "জাতীয় পর্যায়ে পুলিশ ও বিচার বিভাগ সংস্কারের প্রস্তাবনা",
            "দেবিদ্বারকে সম্পূর্ণ মাদক ও চাঁদাবাজমুক্ত এলাকা ঘোষণা",
            "প্রানিজ ও কৃষি সম্পদের উন্নয়ন তদারকি"
        ]
    },
    {
        id: "ncp",
        title: "রাজনৈতিক ও সাংগঠনিক নেতৃত্ব",
        subtitle: "জাতীয় নাগরিক কমিটি (NCP) - দক্ষিণ অঞ্চল",
        icon: <Users className="text-blue-500" size={32} />,
        color: "bg-blue-50",
        description: "এনসিপি-র দক্ষিণ অঞ্চলের প্রধান সংগঠক হিসেবে তিনি তৃণমূল পর্যায়ে রাজপথের শক্তিকে একটি সুসংগঠিত রাজনৈতিক কাঠামোতে রূপান্তর করার কাজ করছেন।",
        tasks: [
            "তৃণমূল পর্যায়ে এনসিপি-র রাজনৈতিক ব্লক গঠন",
            "জাতীয় সমঝোতার রজনীতি (Harmony Politics) প্রচার",
            "উত্তরাধিকার ও নারী অধিকার ভিত্তিক 'জেন-জেড' ম্যান্ডেট বাস্তবায়ন",
            "দ্বিতীয় প্রজাতন্ত্রের সাংগঠনিক রূপরেখা প্রণয়ন"
        ]
    },
    {
        id: "revolution",
        title: "বিপ্লবী সমন্বয় ও সামাজিক আন্দোলন",
        subtitle: "বৈষম্যবিরোধী ছাত্র আন্দোলন (জুলাই ২০২৪)",
        icon: <Zap className="text-orange-500" size={32} />,
        color: "bg-orange-50",
        description: "বিপ্লবী সমন্বয়ক থেকে রাজপথের নেতা হিসেবে তিনি ২০২৪ সালের জুলাই বিপ্লবের সময় গণবিক্ষোভ ও 'বাংলা ব্লকেড' কর্মসূচি সমন্বয় করেছেন।",
        tasks: [
            "জুলাই বিপ্লবের সময় 'বাংলা ব্লকেড' কর্মসূচির নকশা ও বাস্তবায়ন",
            "পুলিশ ও গোয়েন্দা দপ্তরে (DB) অনশন কর্মসূচি নেতৃত্ব",
            "বেসামরিক সিভিল সোসাইটি ও ছাত্র সংগঠনের যোগসূত্র স্থাপন",
            "বিকল্প রাষ্ট্রক্ষমতা ও বিপ্লবী ম্যান্ডেট সুরক্ষা"
        ]
    },
    {
        id: "education",
        title: "ডিজিটাল শিক্ষাদান ও পেডাগোজি",
        subtitle: "অনলাইন ইংরেজি শিক্ষা ও ভর্তি প্রস্তুতি",
        icon: <GraduationCap className="text-purple-500" size={32} />,
        color: "bg-purple-50",
        description: "বিপ্লবে প্রবেশের আগে তিনি বাংলাদেশের অন্যতম জনপ্রিয় অনলাইন শিক্ষক ছিলেন। তার ইংরেজি পাঠদানের মধ্য দিয়েই তিনি দেশের তরুণ সমাজের সাথে এক বিশাল ডিজিটাল নেটওয়ার্ক গড়ে তোলেন।",
        tasks: [
            "টোফেল (TOEFL) ও বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি গাইডেন্স",
            "জটিল লিঙ্গুইস্টিক বিষয়গুলোকে সহজবোধ্যভাবে উপস্থাপন",
            "তরুণদের মাঝে লিডারশিপ ও লজিক্যাল স্কিল ডেভেলপমেন্ট"
        ]
    }
];

export default function Work() {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-slate-900 selection:text-white font-sans overflow-x-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-44 pb-24 px-6 bg-white overflow-hidden">
                {/* Background Text Overlay */}
                <div className="absolute top-40 right-0 select-none pointer-events-none opacity-[0.03] hidden lg:block">
                    <h1 className="text-[20vw] font-display font-black leading-none text-slate-950">ACTION</h1>
                </div>

                <div className="max-w-7xl mx-auto relative">
                    <ScrollReveal className="max-w-4xl">
                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-full mb-8">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">পোর্টফোলিও অফ ইমপ্যাক্ট</span>
                        </div>
                        <h1 className="font-display text-6xl md:text-9xl font-bold text-slate-950 leading-[0.85] mb-12 tracking-tighter">
                            কাজ ও <br /> অবদান।
                        </h1>
                        <p className="text-2xl md:text-3xl text-slate-500 font-light leading-relaxed font-display">
                            একজন সমন্বয়ক, শিক্ষক এবং সংসদ সদস্য হিসেবে <br className="hidden md:block" />
                            হাসনাত আবদুল্লাহর বহুমুখী কর্মতৎপরতা।
                        </p>
                    </ScrollReveal>

                    <RevealGrid className="grid lg:grid-cols-2 gap-10 mt-24">
                        {workCategories.map((category) => (
                            <RevealItem
                                key={category.id}
                                className={`relative ${category.color} p-12 lg:p-16 border border-slate-200 group overflow-hidden h-full shadow-sm hover:shadow-xl transition-all duration-500`}
                            >
                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                                        {category.icon}
                                    </div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-3">{category.subtitle}</p>
                                    <h3 className="font-display text-4xl font-bold text-slate-950 mb-8 leading-tight">{category.title}</h3>
                                    <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-xl font-sans">{category.description}</p>

                                    <div className="space-y-4 pt-10 border-t border-slate-200/50">
                                        {category.tasks.map((task, i) => (
                                            <div key={i} className="flex items-center gap-4 text-sm font-bold text-slate-800 font-sans">
                                                <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                                                {task}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Decorative background icons */}
                                <div className="absolute -right-20 -bottom-20 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700">
                                    <div className="scale-[8]">
                                        {category.icon}
                                    </div>
                                </div>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </div>
            </section>

            {/* Key Result Area - Case Study Style */}
            <section className="py-32 px-6 bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <ScrollReveal className="text-center mb-20">
                        <div className="section-label !text-emerald-500 mb-6 mx-auto">মূল লক্ষ্য ও অগ্রাধিকার</div>
                        <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 leading-tight max-w-4xl mx-auto">
                            "জুলাই চার্টার ২০২৫" বাস্তবায়ন এবং দেবিদ্বারের রূপান্তর।
                        </h2>
                    </ScrollReveal>

                    <RevealGrid className="grid lg:grid-cols-3 gap-px bg-slate-800 border-l border-r border-slate-800">
                        {[
                            {
                                label: "সুশাসন ও সংস্কার",
                                title: "পুলিশ ও বিচার বিভাগ",
                                detail: "রাষ্ট্রীয় বাহিনীকে দলীয় প্রভাবমুক্ত করে জনগণের সেবক হিসেবে পুনর্গঠনের প্রস্তাবনা পেশ।",
                                icon: <ShieldCheck size={40} className="text-emerald-400" />
                            },
                            {
                                label: "স্থানীয় উন্নয়ন",
                                title: "মাদক ও চাঁদাবাজমুক্ত দেবিদ্বার",
                                detail: "স্থানীয় তরুণদের কর্মসংস্থান নিশ্চিত করা এবং অপরাধমূলক সিন্ডিকেট সম্পূর্ণ নির্মূল করা।",
                                icon: <Target size={40} className="text-emerald-400" />
                            },
                            {
                                label: "জাতীয় সার্বভৌমত্ব",
                                title: "বাংলাদেশপন্থা ও বৈদেশিক নীতি",
                                detail: "সেভেন সিস্টার্স অঞ্চলকে ঘিরে ভারত বিরোধী তোষণ নীতির অবসান ও সার্বভৌমত্ব সুরক্ষা।",
                                icon: <Globe size={40} className="text-emerald-400" />
                            }
                        ].map((feature, i) => (
                            <RevealItem key={i} className="bg-slate-950 p-12 hover:bg-slate-900 transition-colors duration-500">
                                <div className="mb-8">{feature.icon}</div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-2">{feature.label}</p>
                                <h3 className="text-2xl font-display font-bold mb-4">{feature.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed font-sans">{feature.detail}</p>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </div>
            </section>

            {/* Archive Section - Document Based */}
            <section className="py-32 px-6 bg-white">
                <ScrollReveal className="max-w-4xl mx-auto text-center">
                    <h2 className="font-display text-4xl font-bold text-slate-950 mb-10 italic">"বিপ্লবের বিজয় তখনই পূর্ণ হবে যখন দেশের প্রতিটি মানুষ তার নায্য অধিকার ফিরে পাবে।"</h2>
                    <div className="h-1 w-20 bg-emerald-500 mx-auto mb-10" />

                    <RevealGrid className="flex flex-wrap justify-center gap-6">
                        {[
                            "জুলাই চার্টার PDF",
                            "সংসদীয় ভাষণ আর্কাইভ",
                            "রুটিন কর্মকাণ্ড",
                            "সিটিজেন রিপোর্ট ২০২৬"
                        ].map((doc, i) => (
                            <RevealItem key={i} className="flex items-center gap-3 px-6 py-3 border border-slate-100 rounded-sm bg-slate-50 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all cursor-pointer">
                                <FileText size={18} className="text-slate-400" />
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600 font-sans">{doc}</span>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </ScrollReveal>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 bg-slate-50 border-t border-slate-200">
                <div className="max-w-7xl mx-auto text-center space-y-8">
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400 font-sans">হাসনাত আবদুল্লাহর কার্যালয় • ২০২৬</div>
                    <p className="text-xs text-slate-500 font-sans max-w-lg mx-auto leading-relaxed">
                        এই পোর্টফোলিওটি বিপ্লবী ম্যান্ডেট এবং ২০২৬ সালের রাজনৈতিক সার্বভৌমত্বের প্রেক্ষাপটে হাসনাত আবদুল্লাহর কর্মকাণ্ডের একটি প্রামাণ্য দলিল হিসেবে তৈরি করা হয়েছে।
                    </p>
                </div>
            </footer>
        </main>
    );
}
