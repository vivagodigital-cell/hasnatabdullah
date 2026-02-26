"use client";

import { motion } from "framer-motion";
import {
    MessageSquare,
    ShieldAlert,
    Map,
    Calendar,
    FileText,
    PhoneCall,
    Send,
    Bell,
    CheckCircle2,
    Clock,
    ArrowRight,
    Users,
    Search,
    AlertCircle
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, RevealGrid, RevealItem } from "@/components/ScrollReveal";

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const deskFacilities = [
    {
        id: "grievance",
        title: "জনঅভিযোগ ও প্রতিকার",
        description: "দেবিদ্বারের যেকোনো অন্যায়, চাঁদাবাজি বা প্রশাসনিক সমস্যার সরাসরি রিপোর্ট করুন।",
        icon: <ShieldAlert className="text-red-500" size={24} />,
        action: "রিপোর্ট জমা দিন"
    },
    {
        id: "appointment",
        title: "সাক্ষাৎকার অনুরোধ",
        description: "সংসদ সদস্যের সাথে জরুরি সাক্ষাতের জন্য সময় নির্ধারণ করুন।",
        icon: <Calendar className="text-blue-500" size={24} />,
        action: "সময় নিন"
    },
    {
        id: "development",
        title: "উন্নয়ন ট্র্যাকার",
        description: "আপনার এলাকায় চলমান রাস্তাঘাট, শিক্ষা ও স্বাস্থ্য প্রকল্পের অগ্রগতি দেখুন।",
        icon: <Map className="text-emerald-500" size={24} />,
        action: "ম্যাপ দেখুন"
    },
    {
        id: "opinion",
        title: "জনমত ও পরামর্শ",
        description: "নতুন কোনো আইন বা স্থানীয় নীতি নির্ধারণে আপনার সুচিন্তিত মতামত দিন।",
        icon: <MessageSquare className="text-purple-500" size={24} />,
        action: "মতামত দিন"
    }
];

const notices = [
    {
        date: "২৬ ফেব্রুয়ারি, ২০২৬",
        category: "জরুরি",
        content: "দেবিদ্বার উপজেলা স্বাস্থ্য কমপ্লেক্সে নতুন ডায়ালাইসিস ইউনিট উদ্বোধন।"
    },
    {
        date: "২৫ ফেব্রুয়ারি, ২০২৬",
        category: "শিক্ষা",
        content: "উপজেলার মেধারীদের জন্য 'হাসনাত আবদুল্লাহ শিক্ষা বৃত্তি'র আবেদন শুরু।"
    },
    {
        date: "২৪ ফেব্রুয়ারি, ২০২৬",
        category: "নিরাপত্তা",
        content: "মাদকের বিরুদ্ধে জিরো টলারেন্স: বিশেষ অপারেশন সংক্রান্ত সভার আপডেট।"
    }
];

export default function CitizenDesk() {
    return (
        <main className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white font-sans overflow-x-hidden">
            <Navbar />

            {/* Hero Section - White Theme Dashboard Style */}
            <section className="relative pt-44 pb-20 px-6 bg-white overflow-hidden">
                {/* Abstract Background Grid - Subtle Gray */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:40px_40px]" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <ScrollReveal className="space-y-10">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full mb-8">
                                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">লাইভ ইন্টারঅ্যাকশন পোর্টাল</span>
                                </div>

                                <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.9] mb-10 tracking-tighter text-slate-950">
                                    সিটিজেন <br /> ডেস্ক।
                                </h1>

                                <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed mb-12 max-w-xl">
                                    সরাসরি আপনার এমপির সাথে যোগাযোগ করুন এবং আপনার এলাকার উন্নয়নে অংশগ্রহণ নিশ্চিত করুন।
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <button className="bg-slate-950 text-white px-8 py-4 text-sm font-bold hover:bg-slate-800 transition-all flex items-center gap-3">
                                    জরুরি অভিযোগ <ShieldAlert size={18} />
                                </button>
                                <button className="bg-white border-2 border-slate-100 text-slate-900 px-8 py-4 text-sm font-bold hover:bg-slate-50 transition-all">
                                    অ্যাপয়েন্টমেন্ট নিন
                                </button>
                            </div>
                        </ScrollReveal>

                        {/* Recent Notices Sidebar */}
                        <ScrollReveal direction="left" className="bg-slate-50 border border-slate-100 p-10 h-full relative">
                            <div className="flex items-center justify-between mb-10">
                                <h3 className="font-display text-2xl font-bold">সাম্প্রতিক আপডেট</h3>
                                <Bell className="text-emerald-500" size={24} />
                            </div>

                            <div className="space-y-8">
                                {notices.map((notice, i) => (
                                    <div key={i} className="group cursor-pointer">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm">
                                                {notice.category}
                                            </span>
                                            <span className="text-[10px] text-slate-400 font-bold">{notice.date}</span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-900 leading-relaxed group-hover:text-emerald-600 transition-colors">
                                            {notice.content}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Facilities Grid */}
            <section className="py-24 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <RevealGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {deskFacilities.map((item) => (
                            <RevealItem
                                key={item.id}
                                className="bg-white p-8 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all group"
                            >
                                <div className="mb-6 p-4 bg-slate-50 w-fit rounded-sm group-hover:bg-slate-900 group-hover:text-white transition-colors duration-500">
                                    {item.icon}
                                </div>
                                <h3 className="font-display text-xl font-bold text-slate-950 mb-4">{item.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed mb-8">{item.description}</p>
                                <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 transition-colors">
                                    {item.action}
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </div>
            </section>

            {/* Notice Board & Grievance Split */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Notice Board */}
                        <ScrollReveal direction="right" className="lg:col-span-5">
                            <div className="flex items-center gap-3 mb-10">
                                <Bell size={24} className="text-emerald-500" />
                                <h2 className="font-display text-3xl font-bold">নোটিশ বোর্ড</h2>
                            </div>
                            <div className="space-y-6">
                                {notices.map((notice, i) => (
                                    <div key={i} className="p-6 border-l-2 border-slate-100 hover:border-emerald-500 transition-colors bg-slate-50/50">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{notice.date}</span>
                                            <span className="text-[9px] px-2 py-0.5 bg-white border border-slate-200 rounded-full font-bold text-emerald-600">{notice.category}</span>
                                        </div>
                                        <p className="text-slate-800 font-medium leading-relaxed">{notice.content}</p>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>

                        {/* Grievance Submission Mockup */}
                        <ScrollReveal direction="left" className="lg:col-span-7 bg-slate-950 p-10 lg:p-16 rounded-sm text-white relative">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[80px] rounded-full" />

                            <h2 className="font-display text-4xl font-bold mb-6">সরাসরি বার্তা পাঠান</h2>
                            <p className="text-slate-400 mb-10 text-lg">আপনার এলাকার সমস্যা বা পরামর্শ সরাসরি এমপি মহোদয়ের প্যানেলে জমা দিন।</p>

                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="আপনার নাম" className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-emerald-500 transition-colors w-full" />
                                    <input type="text" placeholder="মোবাইল নম্বর" className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-emerald-500 transition-colors w-full" />
                                </div>
                                <select className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-emerald-500 transition-colors w-full text-slate-400">
                                    <option>বিষয় নির্বাচন করুন</option>
                                    <option>সাধারণ অভিযোগ</option>
                                    <option>জরুরি সহায়তা</option>
                                    <option>উন্নয়ন পরামর্শ</option>
                                </select>
                                <textarea rows={4} placeholder="আপনার বার্তাটি এখানে লিখুন..." className="bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-emerald-500 transition-colors w-full"></textarea>

                                <button className="w-full py-5 bg-emerald-500 text-white font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-emerald-400 transition-colors group">
                                    বার্তা পাঠান
                                    <Send size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </ScrollReveal>

                    </div>
                </div>
            </section>

            {/* Facilities/Programs Specific to MP Role */}
            <section className="py-24 px-6 bg-slate-950 text-white border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <ScrollReveal className="text-center mb-16">
                        <h2 className="font-display text-4xl font-bold">নাগরিক সেবা ও সুবিধাসমূহ</h2>
                    </ScrollReveal>

                    <RevealGrid className="grid md:grid-cols-3 gap-12">
                        {[
                            { title: "যুব প্রশিক্ষণ স্কিম", detail: "দেবিদ্বারের ৫০০০ তরুণকে আইটি ও ফ্রিল্যান্সিং প্রশিক্ষণের আওতাভুক্ত করার পরিকল্পনা।" },
                            { title: "অভিযোগ বুথ", detail: "উপজেলার প্রতিটি ইউনিয়নে ডিজিটাল কমপ্লেন বক্স স্থাপন, যেখানে সরাসরি ভিডিও কল সুবিধা থাকবে।" },
                            { title: "উন্মুক্ত বাজেট আলাপ", detail: "এলাকার উন্নয়নের বাজেট নির্ধারণে জনগণের সরাসরি অংশগ্রহণ ও স্বচ্ছতা নিশ্চিতকরণ।" }
                        ].map((item, i) => (
                            <RevealItem key={i} className="space-y-4">
                                <div className="w-12 h-[1px] bg-emerald-500 mb-6" />
                                <h3 className="text-2xl font-display font-bold">{item.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{item.detail}</p>
                                <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:underline">
                                    আরও জানুন
                                </div>
                            </RevealItem>
                        ))}
                    </RevealGrid>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-6 bg-white border-t border-slate-100">
                <div className="max-w-7xl mx-auto text-center space-y-8">
                    <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">সিটিজেন ডেস্ক • দেবিদ্বার অফিস</div>
                    <p className="text-xs text-slate-500 font-sans max-w-lg mx-auto leading-relaxed">
                        এটি হাসনাত আবদুল্লাহর অফিশিয়াল সিটিজেন পোর্টাল। আপনার প্রতিটি পরামর্শ ও অভিযোগ অত্যন্ত গুরুত্বের সাথে পর্যবেক্ষণ করা হয়।
                    </p>
                </div>
            </footer>
        </main>
    );
}
