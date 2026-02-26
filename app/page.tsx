"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  Phone,
  Calendar,
  ChevronRight,
  Building2,
  EyeOff,
  ExternalLink,
  ShieldCheck,
  Scale,
  Globe,
  Building
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, RevealGrid, RevealItem } from "@/components/ScrollReveal";

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  };

  return (
    <main id="home" className="min-h-screen bg-white text-slate-900 selection:bg-slate-900 selection:text-white font-sans overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">

          <div className="flex-1 order-2 lg:order-1">
            <ScrollReveal className="space-y-10">
              <div>
                <div className="section-label">সংসদ সদস্য</div>
                <h1 className="font-display text-5xl md:text-7xl font-bold text-slate-950 leading-[1.1] mb-8">
                  হাসনাত-আবদুল্লাহ
                </h1>
                <p className="text-xl md:text-2xl text-slate-600 font-light max-w-2xl leading-relaxed font-sans">
                  দ্বিতীয় প্রজাতন্ত্রের অগ্রপথিক এবং কুমিল্লা-৪ (দেবিদ্বার) আসনের নির্বাচিত সংসদ সদস্য। ছাত্র-জনতার বিপ্লবের চেতনা রক্ষায় এবং দুর্নীতিমুক্ত প্রশাসনিক কাঠামো গড়তে প্রতিশ্রুতিবদ্ধ।
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <Link href="/desk" className="btn-primary">
                  জনসংযোগ অফিস <ArrowRight size={20} />
                </Link>
                <Link href="/about" className="btn-secondary group">
                  জীবনী পড়ুন <ArrowUpRight size={18} className="text-slate-400 group-hover:text-slate-900 transition-colors" />
                </Link>
              </div>

              <RevealGrid className="pt-8 grid grid-cols-2 md:grid-cols-3 gap-12 border-t border-slate-100">
                <RevealItem>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">ভোটার ম্যান্ডেট</p>
                  <p className="text-3xl font-display font-bold text-slate-950">১৬৬,৫৮৩</p>
                  <p className="text-xs text-slate-500 mt-1">সবগুলো কেন্দ্রে জয়ী</p>
                </RevealItem>
                <RevealItem>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">জয়ের ব্যবধান</p>
                  <p className="text-3xl font-display font-bold text-slate-950">১১৬,৬৯৮</p>
                  <p className="text-xs text-slate-500 mt-1">ঐতিহাসিক ভূমিধস জয়</p>
                </RevealItem>
                <RevealItem className="hidden md:block">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">রাজনৈতিক অবস্থান</p>
                  <p className="text-xl font-bold text-slate-900">জাতীয় নাগরিক কমিটি</p>
                  <p className="text-xs text-slate-500 mt-1">প্রধান সংগঠক</p>
                </RevealItem>
              </RevealGrid>
            </ScrollReveal>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[450px] order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] bg-slate-50 overflow-hidden border border-slate-100">
              <Image
                src="/hasnat.png"
                alt="হাসনাত আবদুল্লাহ"
                fill
                className="object-cover transition-all duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
            </div>
            <div className="mt-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 font-sans">
              <span>২০২৬ সাধারণ নির্বাচন</span>
              <span>অফিসিয়াল পোর্ট্রেট</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 1. Public Grievance Tracker */}
      <section id="desk" className="py-24 bg-slate-50/50 border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal direction="down" className="section-label">জন-অভিযোগ ও সমাধান ট্র্যাকার</ScrollReveal>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Resolution Stats */}
            <ScrollReveal direction="right" className="lg:col-span-1 space-y-8">
              <h3 className="font-display text-4xl font-bold text-slate-900 leading-tight">
                আপনার অভিযোগ, <br /> আমাদের অগ্রাধিকার।
              </h3>
              <p className="text-slate-500 leading-relaxed font-sans">
                দেবিদ্বারের যেকোনো দুর্নীতি, চাঁদাবাজি বা প্রশাসনিক অনিয়ম সরাসরি আমাদের দপ্তরে রিপোর্ট করুন। আপনার তথ্য গোপন রাখা হবে।
              </p>

              <div className="space-y-4 pt-4">
                <div className="bg-white p-5 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="font-bold text-slate-900 font-sans">সমাধানকৃত</span>
                  </div>
                  <span className="text-2xl font-display font-bold text-slate-900">৪১২</span>
                </div>
                <div className="bg-white p-5 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                      <Clock size={20} />
                    </div>
                    <span className="font-bold text-slate-900 font-sans">প্রক্রিয়াধীন</span>
                  </div>
                  <span className="text-2xl font-display font-bold text-slate-900">৮৭</span>
                </div>
                <div className="bg-white p-5 border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                      <AlertCircle size={20} />
                    </div>
                    <span className="font-bold text-slate-900 font-sans">প্রাপ্ত অভিযোগ</span>
                  </div>
                  <span className="text-2xl font-display font-bold text-slate-900">৫২৭</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Submission Form */}
            <ScrollReveal direction="left" className="lg:col-span-2 bg-white p-2">
              <div className="border border-slate-200 p-8 md:p-12 shadow-sm">
                <form className="grid md:grid-cols-2 gap-10">
                  <div className="col-span-full">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block mb-5 font-sans">অভিযোগের ধরণ নির্বাচন করুন</label>
                    <RevealGrid className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: "দুর্নীতি", icon: "⚖️" },
                        { label: "চাঁদাবাজি", icon: "👮" },
                        { label: "রাস্তাঘাট", icon: "🛣️" },
                        { label: "মাদক", icon: "🚫" }
                      ].map((cat) => (
                        <RevealItem
                          key={cat.label}
                          className="flex flex-col items-center gap-2 py-5 border border-slate-100 bg-slate-50/50 text-xs font-bold hover:border-slate-900 hover:bg-white transition-all transition-colors font-sans group"
                        >
                          <span className="text-lg grayscale group-hover:grayscale-0 transition-all">{cat.icon}</span>
                          <span className="uppercase tracking-widest text-slate-600 group-hover:text-slate-950">{cat.label}</span>
                        </RevealItem>
                      ))}
                    </RevealGrid>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block font-sans">আপনার নাম (ঐচ্ছিক)</label>
                    <input
                      type="text"
                      className="w-full bg-slate-50 border border-slate-100 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-all font-sans placeholder:text-slate-300"
                      placeholder="যেমন: আবিল আহমেদ"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block font-sans">মোবাইল নম্বর</label>
                    <input
                      type="text"
                      className="w-full bg-slate-50 border border-slate-100 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-all font-sans placeholder:text-slate-300"
                      placeholder="০১৭XXXXXXXX"
                    />
                  </div>

                  <div className="col-span-full space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block font-sans">অভিযোগের বিস্তারিত বিবরণ</label>
                    <textarea
                      rows={5}
                      className="w-full bg-slate-50 border border-slate-100 px-4 py-4 text-sm focus:outline-none focus:border-slate-900 focus:bg-white transition-all font-sans resize-none placeholder:text-slate-300"
                      placeholder="আপনার অভিযোগটি এখানে বিস্তারিতভাবে লিখুন যাতে আমরা কার্যকর ব্যবস্থা নিতে পারি..."
                    />
                  </div>

                  <div className="col-span-full pt-4 border-t border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <button className="btn-primary group bg-slate-900 text-white px-8 py-4 font-bold transition-all hover:bg-slate-800 flex items-center gap-3">
                      অভিযোগ জমা দিন
                      <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                        <EyeOff size={14} />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-widest font-sans max-w-[200px] leading-tight">
                        আপনার গোপনীয়তা আমাদের সর্বোচ্চ অগ্রাধিকার।
                      </p>
                    </div>
                  </div>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Debidwar Development Map */}
      <section id="work" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="section-label">উন্নয়ন মানচিত্র: দেবিদ্বার</div>

          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal direction="left" className="space-y-10">
              <div>
                <div className="section-label">উন্নয়ন মানচিত্র</div>
                <h2 className="font-display text-4xl md:text-6xl font-bold text-slate-950 mb-8 leading-[1.1]">
                  দেবিদ্বার <br /> ট্রান্সফরমেশন।
                </h2>
                <p className="text-lg text-slate-500 font-sans leading-relaxed">
                  আমরা কেবল রাস্তাঘাট নয়, বরং একটি জবাবদিহিমূলক প্রশাসনিক কাঠামো গড়ছি। প্রতিটি প্রকল্পের স্বচ্ছতা এবং গুণগত মান সরাসরি স্মার্ট ম্যাপের মাধ্যমে আপনি নিজেই তদারকি করতে পারবেন।
                </p>
              </div>

              <RevealGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: "দুর্নীতিমুক্ত প্রশাসন", desc: "জিরো টলারেন্স নীতিতে প্রতিটি ইউনিয়নে স্বচ্ছতা নিশ্চিতকরণ।" },
                  { title: "তরুণ উদ্যোক্তা তহবিল", desc: "৫০০ কোটি টাকার বিশেষ ঋণ সহায়তা ও কারিগরি প্রশিক্ষণ।" },
                  { title: "স্মার্ট হেলথ কানেক্ট", desc: "দেবিদ্বারের প্রতিটি নাগরিকের জন্য ডিজিটাল হেলথ কার্ড।" },
                  { title: "শিক্ষা বিপ্লব ২০২৬", desc: "মডেল স্কুল ও আধুনিক বিজ্ঞান গবেষণাগার স্থাপন।" }
                ].map((item, i) => (
                  <RevealItem key={i} className="flex gap-4">
                    <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-500 font-sans">{item.desc}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGrid>

              <Link href="/work" className="btn-secondary">
                সকল প্রকল্পের তালিকা <ExternalLink size={16} />
              </Link>
            </ScrollReveal>

            <ScrollReveal direction="right" className="relative aspect-square bg-slate-50 border border-slate-100 p-12 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path d="M10,10 L90,10 L90,90 L10,90 Z" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2" />
                </svg>
              </div>
              <div className="text-center space-y-4 relative z-10">
                <div className="w-20 h-20 bg-white rounded-full border-4 border-slate-100 shadow-xl mx-auto flex items-center justify-center text-slate-300">
                  <MapPin size={32} />
                </div>
                <p className="font-display font-bold text-xl text-slate-400">দেবিদ্বার ইন্টারঅ্যাক্টিভ ম্যাপ</p>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] font-sans">শিগগিরই আসছে</p>
              </div>

              {/* Floating Map Nodes Mockup */}
              <div className="absolute top-1/4 left-1/4 animate-pulse">
                <div className="w-3 h-3 bg-brand-accent rounded-full shadow-lg shadow-brand-accent/50" />
              </div>
              <div className="absolute bottom-1/3 right-1/4 animate-pulse delay-700">
                <div className="w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-24 px-6 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="section-label">ভিশন ও রাষ্ট্রসংস্কার</div>
          <ScrollReveal className="grid lg:grid-cols-2 gap-16 mb-16 items-center">
            <h3 className="font-display text-4xl md:text-5xl font-bold text-slate-950 leading-tight">
              দ্বিতীয় প্রজাতন্ত্রের পথে <br /> একটি নতুন সামাজিক চুক্তি।
            </h3>
            <p className="text-lg text-slate-500 font-sans leading-relaxed">
              জুলাই বিপ্লবের রক্তিম স্মৃতি এবং বীর শহীদদের আত্মত্যাগ বৃথা যেতে দেব না। আমাদের মূল লক্ষ্য হলো বাংলাদেশের বিদ্যমান 'সাংবিধানিক স্বৈরতন্ত্র' পুরোপুরি উপড়ে ফেলা এবং এমন এক রাষ্ট্রব্যবস্থা গড়ে তোলা যেখানে প্রতি নাগরিক পাবে সার্বভৌমত্বের স্বাদ।
            </p>
          </ScrollReveal>

          <RevealGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "সাংবিধানিক গণপরিষদ",
                desc: "বিদ্যমান সংবিধানের আমূল পরিবর্তন করে নতুন একটি গণপরিষদের মাধ্যমে গণতান্ত্রিক রাষ্ট্র গঠন।",
                icon: <ShieldCheck className="text-brand-accent" size={32} />
              },
              {
                title: "সম্প্রীতির রাজনীতি",
                desc: "ইসলামবিদ্বেষী রাজনীতি বা ধর্মীয় উগ্রবাদ নয়, বরং সকল নাগরিকের মাঝে সাংস্কৃতিক সম্প্রীতি প্রতিষ্ঠা।",
                icon: <Scale className="text-brand-accent" size={32} />
              },
              {
                title: "বাংলাদেশপন্থা",
                desc: "জাতীয় স্বার্থকে সবার উপরে রেখে Muscular এবং সার্বভৌম এক বৈদেশিক নীতিনির্ধারণ।",
                icon: <Globe className="text-brand-accent" size={32} />
              },
              {
                title: "প্রশাসনিক বিকেন্দ্রীকরণ",
                desc: "ঢাকাকেন্দ্রিক শাসন নয়, বরং গ্রাম থেকে শহর পর্যন্ত ক্ষমতার গণতন্ত্রীকরণ ও প্রশাসনিক সংস্কার।",
                icon: <Building className="text-brand-accent" size={32} />
              }
            ].map((item, i) => (
              <RevealItem key={i}>
                <Link href="/vision" className="bg-white p-8 border border-slate-100 shadow-sm hover:border-slate-900 transition-all flex flex-col gap-6 group h-full">
                  <div className="w-16 h-16 bg-slate-50 flex items-center justify-center rounded-2xl group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-2xl text-slate-950 mb-3">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed font-sans">{item.desc}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGrid>
        </div>
      </section>

      {/* 3. Emergency/Direct Access */}
      <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-full bg-slate-900/50 skew-x-12 translate-x-32" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="section-label !text-slate-500">সিটিজেন সাপোর্ট ও যোগাযোগ</div>

          <RevealGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Appointment */}
            <RevealItem>
              <Link href="/desk" className="bg-slate-900/50 border border-slate-800 p-8 hover:bg-slate-800/80 transition-all group block h-full">
                <Calendar className="text-brand-accent mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                <h4 className="font-display text-2xl font-bold mb-4">সাক্ষাতের জন্য আবেদন</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 font-sans">
                  সংসদ সদস্যের সাথে সরাসরি কথা বলতে বা দেখা করতে অনলাইনে সময় বুক করুন। আমাদের সচিবালয় আপনার সাথে যোগাযোগ করবে।
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:text-brand-accent transition-colors font-sans">
                  অ্যাপয়েন্টমেন্ট নিন <ChevronRight size={16} />
                </div>
              </Link>
            </RevealItem>

            {/* Helpline */}
            <RevealItem>
              <div className="bg-slate-900/50 border border-slate-800 p-8 hover:bg-slate-800/80 transition-all group h-full">
                <Phone className="text-brand-accent mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                <h4 className="font-display text-2xl font-bold mb-4">জরুরি হটলাইন</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 font-sans">
                  যেকোনো জরুরি প্রশাসনিক বা উন্নয়নমূলক সমস্যায় সরাসরি আমাদের কন্ট্রোল রুমে ২৪/৭ কল করুন।
                </p>
                <div className="text-xl font-bold text-white font-sans tracking-widest">১৬২৬৩ (দেবিদ্বার)</div>
              </div>
            </RevealItem>

            {/* Service Guide */}
            <RevealItem>
              <Link href="/vision" className="bg-slate-900/50 border border-slate-800 p-8 hover:bg-slate-800/80 transition-all group block h-full">
                <Building2 className="text-brand-accent mb-6 group-hover:scale-110 transition-transform" size={40} strokeWidth={1.5} />
                <h4 className="font-display text-2xl font-bold mb-4">সরকারি সেবা নির্দেশিকা</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 font-sans">
                  পাসপোর্ট, এনআইডি বা অন্যান্য সরকারি সেবা পেতে কোনো সমস্যার সম্মুখীন হলে আমাদের এই গাইডলাইনটি অনুসরণ করুন।
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:text-brand-accent transition-colors font-sans">
                  গাইডটি দেখুন <ChevronRight size={16} />
                </div>
              </Link>
            </RevealItem>
          </RevealGrid>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400 font-sans">
            &copy; ২০২৬ হাসনাত আবদুল্লাহর কার্যালয়। সকল স্বত্ব সংরক্ষিত।
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors font-sans">ফেসবুক</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors font-sans">এক্স (টুইটার)</a>
            <a href="#" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors font-sans">ইউটিউব</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
