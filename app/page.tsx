"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Share2,
  Feather,
  Smile,
  Languages,
  LayoutTemplate,
  Users2,
  Check,
  ChevronDown,
  ChevronUp,
  X,
  ArrowRight,
  Zap,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  // State for Billing Toggle (Monthly / Annual)
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");

  // State for FAQ Accordion (open index, default 0 for first question as in screenshot)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // State for Demo Modal
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [demoPrompt, setDemoPrompt] = useState("신제품 런칭을 위한 매력적인 인스타그램 홍보 문구 작성");
  const [demoGenerated, setDemoGenerated] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // State for Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleRunDemo = () => {
    setIsGenerating(true);
    setDemoGenerated("");
    setTimeout(() => {
      setDemoGenerated(
        `✨ [WriteFlow AI 추천 카피]\n\n"당신의 일상에 특별함을 더하는 순간. 드디어 베일을 벗은 New 컬렉션을 만나보세요!\n\n💡 사전 예약 시 20% 특별 얼리버드 혜택 & 한정판 굿즈 증정!\n👉 프로필 링크에서 지금 바로 확인하세요. #신제품출시 #얼리버드 #WriteFlow"`
      );
      setIsGenerating(false);
    }, 1000);
  };

  // FAQ Data matching screenshot
  const faqs = [
    {
      question: "무료 체험은 어떻게 진행되나요?",
      answer:
        "가입 후 14일 동안 Pro 플랜의 모든 기능을 무료로 이용하실 수 있습니다. 신용카드 정보는 필요하지 않습니다.",
    },
    {
      question: "언제든지 구독을 취소할 수 있나요?",
      answer:
        "네, 마이페이지에서 언제든지 클릭 한 번으로 간편하게 해지할 수 있습니다. 해지 시에도 남은 결제 주기까지는 모든 기능을 그대로 이용하실 수 있습니다.",
    },
    {
      question: "제 데이터는 안전한가요?",
      answer:
        "WriteFlow는 모든 텍스트를 엔드-투-엔드(E2E) 암호화하여 안전하게 전송 및 보관합니다. 사용자가 작성한 문서는 절대 AI 모델 학습에 사용되지 않습니다.",
    },
    {
      question: "환불이 가능합니까?",
      answer:
        "결제일로부터 7일 이내에 사용량이 없는 경우 100% 전액 환불을 보장합니다. 고객센터로 문의해 주시면 신속히 처리해 드립니다.",
    },
    {
      question: "어떤 결제 수단을 지원하나요?",
      answer:
        "국내외 모든 주요 신용카드(Visa, MasterCard, Amex), 카카오페이, 네이버페이, 토스페이 및 무통장 입금을 지원합니다.",
    },
  ];

  // Features Data matching screenshot
  const features = [
    {
      icon: <Share2 className="w-5 h-5 text-indigo-600" />,
      title: "AI 글쓰기 어시스턴트",
      desc: "클릭 한 번으로 콘텐츠 생성",
    },
    {
      icon: <Feather className="w-5 h-5 text-indigo-600" />,
      title: "언제나 완벽한 문법",
      desc: "오류 없는 깔끔한 문장 완성",
    },
    {
      icon: <Smile className="w-5 h-5 text-indigo-600" />,
      title: "브랜드 목소리에 맞게 조절",
      desc: "일관된 브랜드 톤 앤 매너 유지",
    },
    {
      icon: <Languages className="w-5 h-5 text-indigo-600" />,
      title: "50개 이상 언어로 작성",
      desc: "글로벌 오디언스를 위한 다국어 지원",
    },
    {
      icon: <LayoutTemplate className="w-5 h-5 text-indigo-600" />,
      title: "100개 이상 템플릿",
      desc: "바로 쓸 수 있는 다양한 양식",
    },
    {
      icon: <Users2 className="w-5 h-5 text-indigo-600" />,
      title: "실시간 협업",
      desc: "팀원들과 함께 동시에 작업",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center selection:bg-purple-100 selection:text-purple-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-green-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Container - optimized for mobile fidelity while expanding elegantly on desktop */}
      <div className="w-full max-w-md md:max-w-xl lg:max-w-3xl xl:max-w-4xl mx-auto flex flex-col bg-white">
        
        {/* 1. Header / Navbar */}
        <header className="w-full px-6 py-4 flex items-center justify-between sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100/60">
          <a href="#" className="flex items-center gap-2 group">
            {/* Logo Icon */}
            <div className="w-7 h-7 rounded-lg border-2 border-indigo-600 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-indigo-600"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              WriteFlow
            </span>
          </a>

          <button
            onClick={() => showToast("회원가입 페이지로 이동합니다.")}
            className="bg-[#2a22c6] hover:bg-[#2019a8] active:scale-95 transition-all text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm hover:shadow-md cursor-pointer"
          >
            Get Started
          </button>
        </header>

        {/* 2. Hero Section */}
        <section className="relative px-6 pt-10 pb-12 flex flex-col items-center text-center overflow-hidden bg-gradient-to-b from-[#f5f2ff] via-[#f9f7ff] to-white">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-purple-200/50 rounded-full blur-3xl pointer-events-none" />

          {/* Hero Headline */}
          <div className="relative z-10 space-y-1 mb-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-gray-950">
              AI와 함께
            </h1>
            <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[#201ba8] via-[#4338ca] to-[#7c3aed] text-transparent bg-clip-text">
              더 빠르게 더 잘
            </div>
            <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#4f46e5]">
              쓰세요
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-xs sm:max-w-md mx-auto mb-8 font-normal">
            아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요.
          </p>

          {/* CTA Buttons */}
          <div className="w-full max-w-xs sm:max-w-sm flex flex-col gap-2.5 mb-10 z-10">
            <button
              onClick={() => showToast("14일 무료 체험이 시작되었습니다!")}
              className="w-full py-3.5 px-6 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-[#3c29d0] to-[#5b22e2] hover:opacity-95 active:scale-[0.98] transition-all shadow-md shadow-indigo-300/50 cursor-pointer"
            >
              무료 체험 시작
            </button>
            <button
              onClick={() => {
                setIsDemoOpen(true);
                handleRunDemo();
              }}
              className="w-full py-2.5 px-6 rounded-xl text-[#3c29d0] font-semibold text-sm bg-[#eeebfe] hover:bg-[#e4dffe] active:scale-[0.98] transition-all border border-indigo-100/50 cursor-pointer"
            >
              데모 보기
            </button>
          </div>

          {/* Hero Mockup Device Card */}
          <div className="w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-xl border border-gray-100/80 bg-white group hover:shadow-2xl transition-all duration-300 relative">
            <div className="relative aspect-[16/10] w-full bg-gray-50">
              <Image
                src="/hero-phone.jpg"
                alt="WriteFlow AI App on Mobile"
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </div>
        </section>

        {/* 3. Features Section ("강력한 기능들") */}
        <section className="px-6 py-14 bg-white flex flex-col items-center">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">
              강력한 기능들
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm">
              글쓰기 경험을 혁신하는 다양한 기능
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="w-full max-w-sm sm:max-w-md lg:max-w-2xl flex flex-col gap-3.5">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_20px_rgba(79,70,229,0.08)] hover:border-indigo-100 transition-all duration-200 group"
              >
                {/* Icon Container with Lavender Pill */}
                <div className="w-11 h-11 rounded-xl bg-[#eeebfe] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  {feat.icon}
                </div>
                {/* Text Content */}
                <div className="flex flex-col text-left">
                  <h3 className="font-bold text-sm text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-gray-500 text-xs mt-0.5 font-normal">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Pricing Section ("합리적인 요금제") */}
        <section className="px-6 py-14 bg-white flex flex-col items-center">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">
              합리적인 요금제
            </h2>

            {/* Toggle Switch */}
            <div className="inline-flex items-center bg-[#eeebfe]/70 p-1 rounded-full border border-indigo-100">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "monthly"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                월간
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  billingCycle === "annual"
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <span>연간</span>
                <span className="bg-[#5822e2] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                  -20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards List */}
          <div className="w-full max-w-sm sm:max-w-md flex flex-col gap-6 mt-4">
            
            {/* Card 1: Free */}
            <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
              <div className="text-left mb-4">
                <h3 className="font-bold text-lg text-gray-900">Free</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold text-gray-950">$0</span>
                  <span className="text-gray-400 text-xs font-medium">/월</span>
                </div>
              </div>

              <div className="space-y-2.5 my-6 text-left">
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>월 5개 문서</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>기본 문법 검사</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>이메일 지원</span>
                </div>
              </div>

              <button
                onClick={() => showToast("현재 무료 요금제를 이용 중입니다.")}
                className="w-full py-2.5 px-4 rounded-xl bg-[#eeebfe] hover:bg-[#e4dffe] text-[#3c29d0] font-semibold text-xs transition-colors cursor-pointer"
              >
                현재 요금제
              </button>
            </div>

            {/* Card 2: Pro (Highlighted) */}
            <div className="relative rounded-2xl p-6 bg-gradient-to-b from-[#f8f7ff] to-white border-2 border-indigo-400 shadow-[0_8px_30px_rgba(79,70,229,0.12)]">
              {/* Badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2a22c6] text-white text-[11px] font-bold px-3.5 py-0.5 rounded-full shadow-md">
                가장 인기
              </div>

              <div className="text-left mb-4">
                <h3 className="font-bold text-lg text-indigo-600">Pro</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold text-gray-950">
                    {billingCycle === "annual" ? "$15" : "$19"}
                  </span>
                  <span className="text-gray-400 text-xs font-medium">/월</span>
                  {billingCycle === "annual" && (
                    <span className="text-[10px] text-indigo-600 font-semibold ml-1">
                      (연간 결제 시)
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 my-6 text-left">
                <div className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>무제한 문서</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>고급 AI</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                  <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>우선 지원 API</span>
                </div>
              </div>

              <button
                onClick={() => showToast("Pro 플랜 결제 페이지로 연결됩니다.")}
                className="w-full py-3 px-4 rounded-xl bg-[#2a22c6] hover:bg-[#2019a8] text-white font-semibold text-xs shadow-md shadow-indigo-300 transition-all active:scale-[0.98] cursor-pointer"
              >
                업그레이드
              </button>
            </div>

            {/* Card 3: Enterprise */}
            <div className="rounded-2xl p-6 bg-white border border-gray-100 shadow-[0_2px_14px_rgba(0,0,0,0.03)] hover:shadow-md transition-all">
              <div className="text-left mb-4">
                <h3 className="font-bold text-lg text-gray-900">Enterprise</h3>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-3xl font-extrabold text-gray-950">
                    {billingCycle === "annual" ? "$39" : "$49"}
                  </span>
                  <span className="text-gray-400 text-xs font-medium">/월</span>
                  {billingCycle === "annual" && (
                    <span className="text-[10px] text-indigo-600 font-semibold ml-1">
                      (연간 결제 시)
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 my-6 text-left">
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>Pro 전체 기능</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>맞춤 AI 학습</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-gray-600">
                  <div className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-indigo-600">
                    <Check className="w-2.5 h-2.5" />
                  </div>
                  <span>전담 매니저 & SSO</span>
                </div>
              </div>

              <button
                onClick={() => showToast("영업팀에 문의가 접수되었습니다.")}
                className="w-full py-2.5 px-4 rounded-xl bg-[#eeebfe] hover:bg-[#e4dffe] text-[#3c29d0] font-semibold text-xs transition-colors cursor-pointer"
              >
                문의하기
              </button>
            </div>

          </div>
        </section>

        {/* 5. FAQ Section ("자주 묻는 질문") */}
        <section className="px-6 py-14 bg-white flex flex-col items-center">
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight text-center mb-8">
            자주 묻는 질문
          </h2>

          <div className="w-full max-w-sm sm:max-w-md flex flex-col gap-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-[0_2px_8px_rgba(0,0,0,0.02)] transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  >
                    <span className="font-semibold text-xs sm:text-sm text-gray-900 leading-snug">
                      {faq.question}
                    </span>
                    <span className="text-gray-400 flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-gray-500 leading-relaxed border-t border-gray-50 bg-[#faf9fe]/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Call To Action (CTA) Section */}
        <section className="px-6 py-16 bg-[#f3efff] flex flex-col items-center">
          <div className="w-full max-w-sm sm:max-w-md bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_4px_24px_rgba(79,70,229,0.08)] border border-purple-100/80">
            <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 leading-tight">
              글쓰기를 혁신할 준비
              <br />
              가 되셨나요?
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3">
              10,000명 이상의 작가와 함께하세요
            </p>

            <button
              onClick={() => showToast("14일 무료 체험 신청 완료!")}
              className="w-full max-w-xs py-3.5 px-6 mt-6 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-[#3c29d0] to-[#5b22e2] hover:opacity-95 active:scale-[0.98] transition-all shadow-md shadow-indigo-300/60 cursor-pointer"
            >
              무료 체험 시작
            </button>

            <span className="text-[11px] text-gray-400 mt-3.5 font-normal">
              신용카드 필요 없음
            </span>
          </div>
        </section>

        {/* 7. Footer */}
        <footer className="w-full px-6 py-12 bg-white flex flex-col items-center text-center border-t border-gray-100">
          <div className="font-extrabold text-lg text-gray-900 tracking-tight mb-4">
            WriteFlow
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-gray-500 mb-6 font-medium">
            <a href="#" className="hover:text-indigo-600 transition-colors">
              Product
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors">
              Features
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors">
              Pricing
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-indigo-600 transition-colors">
              Terms
            </a>
          </div>

          <p className="text-[11px] text-gray-400">
            © 2024 WriteFlow AI. All rights reserved.
          </p>
        </footer>

      </div>

      {/* Interactive Demo Modal */}
      {isDemoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-gray-100 relative">
            <button
              onClick={() => setIsDemoOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 transition-colors p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                WriteFlow AI 데모 체험
              </h3>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              원하시는 주제를 입력하고 AI가 순식간에 작성하는 문장을 확인해 보세요.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">
                  작성 요청 프롬프트
                </label>
                <input
                  type="text"
                  value={demoPrompt}
                  onChange={(e) => setDemoPrompt(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  placeholder="예: 블로그 포스팅, 이메일, 마케팅 문구 등"
                />
              </div>

              <button
                onClick={handleRunDemo}
                disabled={isGenerating}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Zap className="w-4 h-4 animate-spin" />
                    AI가 글을 작성하고 있습니다...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    콘텐츠 생성하기
                  </>
                )}
              </button>

              {demoGenerated && (
                <div className="mt-4 p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-gray-800 leading-relaxed whitespace-pre-line animate-in fade-in">
                  {demoGenerated}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => {
                  setIsDemoOpen(false);
                  showToast("14일 무료 체험을 시작합니다!");
                }}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
              >
                지금 무료로 시작하기 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
