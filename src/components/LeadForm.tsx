"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ArrowRight, CheckCircle2, Lock, Home, Sparkles, BadgeCheck, Loader2, HeartPulse, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Step = 1 | 2 | 3 | 4;

interface FormData {
  serviceType: string;
  detail: string;
  zipCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export function LeadForm() {
  const router = useRouter();
  const [step, setStep] = React.useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const autoRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const slides = React.useMemo(
    () => [
      {
        key: "health",
        title: "Health Services",
        subtitle: "Weight, Insurance & Lifestyle Solutions",
        icon: HeartPulse,
        onSelect: () => handleServiceSelect("health"),
      },
      {
        key: "debt",
        title: "Debt Relief",
        subtitle: "Consolidation & Settlement",
        icon: ShieldCheck,
        onSelect: () => handleServiceSelect("debt"),
      },
      {
        key: "home",
        title: "Home Services",
        subtitle: "Solar, Roofing & More",
        icon: Home,
        onSelect: () => handleServiceSelect("home"),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const [formData, setFormData] = React.useState<FormData>({
    serviceType: "",
    detail: "",
    zipCode: "",
    firstName: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const wrapIndex = (idx: number) => {
    const count = slides.length;
    return (idx + count) % count;
  };

  const pauseAuto = React.useCallback((resumeAfterMs = 5000) => {
    setIsPaused(true);
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
    if (resumeRef.current) {
      clearTimeout(resumeRef.current);
    }
    resumeRef.current = setTimeout(() => {
      setIsPaused(false);
    }, resumeAfterMs);
  }, []);

  const goTo = React.useCallback(
    (next: number, dir: number) => {
      setDirection(dir);
      setActiveIndex((prev) => wrapIndex(next));
    },
    [slides.length]
  );

  const goNext = React.useCallback(() => {
    pauseAuto();
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo, pauseAuto]);

  const goPrev = React.useCallback(() => {
    pauseAuto();
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo, pauseAuto]);

  React.useEffect(() => {
    if (step !== 1 || isPaused) return;
    autoRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => wrapIndex(prev + 1));
    }, 3000);
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, [step, isPaused]);

  const cardVariants = {
    initial: (dir: number) => ({ 
      opacity: 0, 
      x: dir >= 0 ? 120 : -120, 
      scale: 0.97,
      filter: "blur(4px)"
    }),
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      filter: "blur(0px)",
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] 
      }
    },
    exit: (dir: number) => ({ 
      opacity: 0, 
      x: dir >= 0 ? -120 : 120,
      scale: 0.97,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] 
      }
    })
  };

  const spotlightVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: 0.4, 
      scale: 1.2,
      transition: { duration: 1.2, ease: "easeOut" }
    },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.7 } }
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 4) as Step);
  const prevStep = () => setStep((s) => Math.max(s - 1, 1) as Step);

  const handleServiceSelect = (type: string) => {
    setFormData({ ...formData, serviceType: type });
    nextStep();
  };

  const handleDetailSelect = (detail: string) => {
    setFormData({ ...formData, detail });
    nextStep();
  };

  const isStep3Valid = formData.zipCode.length === 5;
  const isStep4Valid = 
    formData.firstName.trim() !== "" && 
    formData.lastName.trim() !== "" && 
    formData.email.trim() !== "" && 
    formData.phone.trim() !== "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isStep4Valid) {
      setError("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        serviceType: formData.serviceType,
        subService: formData.detail,
        zip: formData.zipCode,
        consent: true,
        source: "website",
      };

      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Submission failed");
      }

      if (data.success) {
        router.push("/thank-you");
      } else {
        throw new Error(data.error || "Submission failed");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-full overflow-hidden rounded-3xl border bg-white shadow-2xl shadow-zinc-200/50 md:max-w-md lg:max-w-xl">
        <div className="relative bg-gradient-to-r from-primary via-primary to-blue-700 px-4 py-4 text-white md:px-8 md:py-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgZmlsbD0iI2ZmZiIgb3BhY2l0eT0iLjA1IiBjeD0iMjAiIGN5PSIyMCIgcj0iMiIvPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-widest opacity-80">
            Step {step} of 4
          </span>
          <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            <Lock className="h-3 w-3" />
            256-bit SSL Secure
          </div>
        </div>
        <div className="relative mt-3 h-2 w-full overflow-hidden rounded-full bg-white/20">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-amber-400"
            initial={{ width: "25%" }}
            animate={{ width: `${step * 25}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      <div className="p-4 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h2 className="text-2xl font-bold text-zinc-900 md:text-3xl">How can we help you today?</h2>
                  <p className="mt-2 text-sm text-zinc-500 md:text-base">Select a service to get started</p>
                </div>
                
                <div className="relative flex h-[220px] items-center justify-center overflow-hidden py-4 md:h-[240px]">
                  <button
                    type="button"
                    onClick={goPrev}
                    onPointerDown={() => pauseAuto()}
                    className="group absolute left-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-zinc-700 shadow-md backdrop-blur transition-all duration-200 hover:scale-110 hover:shadow-lg active:scale-95 md:left-3 md:h-10 md:w-10"
                    aria-label="Previous"
                  >
                    <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ backgroundImage: "radial-gradient(80% 80% at 20% 20%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.0) 60%)" }} />
                    <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
                  </button>

                  <div className="relative w-full px-1">
                    <AnimatePresence mode="popLayout" custom={direction}>
                      <motion.div
                        key={slides[activeIndex]?.key}
                        custom={direction}
                        variants={cardVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragStart={() => pauseAuto()}
                        onDragEnd={(_, info) => {
                          const threshold = 50;
                          if (info.offset.x < -threshold || info.velocity.x < -600) {
                            goNext();
                          } else if (info.offset.x > threshold || info.velocity.x > 600) {
                            goPrev();
                          }
                        }}
                        className="w-full touch-pan-y"
                      >
                        <button
                          type="button"
                          onClick={() => slides[activeIndex]?.onSelect()}
                          onPointerDown={() => pauseAuto()}
                          className="group relative flex min-h-[180px] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-5 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] shadow-[0_10px_30px_rgba(0,0,0,0.08)] ring-2 ring-blue-500/30 overflow-hidden md:p-6"
                        >
                          <motion.div
                            key={`glow-${slides[activeIndex]?.key}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.2 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-6 rounded-3xl blur-2xl md:-inset-8"
                            style={{
                              backgroundImage:
                                "radial-gradient(60% 60% at 50% 40%, rgba(59,130,246,0.8) 0%, rgba(59,130,246,0) 60%)",
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent opacity-60" />
                          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-primary to-blue-600 text-white shadow-lg shadow-primary/20 transition-all duration-300 group-hover:-translate-y-1">
                            {slides[activeIndex]?.icon ? React.createElement(slides[activeIndex].icon, { className: "h-8 w-8" }) : null}
                          </div>
                          <div className="relative space-y-1 text-center">
                            <span className="block text-lg font-bold text-zinc-900">{slides[activeIndex]?.title}</span>
                            <span className="block max-w-[200px] text-xs text-zinc-500">{slides[activeIndex]?.subtitle}</span>
                          </div>
                        </button>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    onPointerDown={() => pauseAuto()}
                    className="group absolute right-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-zinc-700 shadow-md backdrop-blur transition-all duration-200 hover:scale-110 hover:shadow-lg active:scale-95 md:right-3 md:h-10 md:w-10"
                    aria-label="Next"
                  >
                    <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ backgroundImage: "radial-gradient(80% 80% at 20% 20%, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.0) 60%)" }} />
                    <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 pt-1">
                  {slides.map((_, i) => {
                    const active = i === activeIndex;
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Go to ${i + 1}`}
                        onClick={() => {
                          pauseAuto();
                          setDirection(i > activeIndex ? 1 : -1);
                          setActiveIndex(i);
                        }}
                        className={`h-2 w-2 rounded-full transition-all ${
                          active
                            ? "h-2.5 w-2.5 bg-primary shadow-[0_0_0_4px_rgba(59,130,246,0.15)]"
                            : "bg-zinc-300 hover:bg-zinc-400"
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center justify-center gap-6 pt-4 text-xs text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                    Free Service
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                    No Obligation
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-zinc-900">
                    {formData.serviceType === "debt" ? "Estimated Debt Amount" : "Service Required"}
                  </h3>
                  <p className="text-sm text-zinc-500 md:text-base">Choose the option that best fits your situation.</p>
                </div>
                <div className="grid gap-3 md:gap-4">
                  {(formData.serviceType === "debt"
                    ? ["$10,000 - $20,000", "$20,000 - $50,000", "$50,000 - $100,000", "$100,000+"]
                    : formData.serviceType === "home"
                    ? ["Solar Installation", "Roofing", "Windows", "Home Warranty", "HVAC", "Plumbing"]
                    : ["Weight Loss", "Weight Gain", "Health Insurance", "Financial Planning", "Lifestyle Improvement", "Self Improvement"]
                  ).map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => handleDetailSelect(option)}
                      className={`group flex min-h-[56px] items-center justify-between rounded-xl border p-4 text-left transition-all duration-200 md:p-5 ${
                        formData.detail === option
                          ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/20"
                          : "border-zinc-200 hover:border-primary hover:bg-primary/5 hover:shadow-md"
                      }`}
                    >
                      <span className="font-medium text-zinc-900">{option}</span>
                      <ArrowRight className="h-4 w-4 text-zinc-300 transition-all group-hover:translate-x-1 group-hover:text-primary" />
                    </button>
                  ))}
                </div>
                <button type="button" onClick={prevStep} className="text-sm font-medium text-zinc-500 transition-colors hover:text-primary">
                  &larr; Back
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-zinc-900">Enter your Zip Code</h3>
                  <p className="text-sm text-zinc-500 md:text-base">We&apos;ll match you with local professionals in your area.</p>
                </div>
                <div className="space-y-4">
                  <Input
                    type="text"
                    placeholder="e.g. 90210"
                    maxLength={5}
                    value={formData.zipCode}
                    onChange={(e) => setFormData({ ...formData, zipCode: e.target.value.replace(/\D/g, "") })}
                    className="h-14 rounded-xl border border-zinc-200 text-center text-2xl font-bold tracking-[0.3em] placeholder:text-zinc-400 transition-all focus-visible:ring-primary/40 md:h-16"
                  />
                  <Button 
                    type="button" 
                    className="h-12 w-full rounded-xl text-lg shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-transform hover:scale-[1.01] md:h-14" 
                    disabled={!isStep3Valid} 
                    onClick={nextStep}
                  >
                    Continue
                  </Button>
                </div>
                <button type="button" onClick={prevStep} className="text-sm font-medium text-zinc-500 transition-colors hover:text-primary">
                  &larr; Back
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <Sparkles className="h-5 w-5 text-amber-500" />
                    <h3 className="text-2xl font-bold text-zinc-900">Almost Done!</h3>
                  </div>
                  <p className="text-sm text-zinc-500 md:text-base">Where should we send your personalized quotes?</p>
                </div>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-zinc-700">First Name</Label>
                      <Input
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="h-12 rounded-xl border border-zinc-200 placeholder:text-zinc-400 transition-all focus-visible:ring-primary/40"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-zinc-700">Last Name</Label>
                      <Input
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="h-12 rounded-xl border border-zinc-200 placeholder:text-zinc-400 transition-all focus-visible:ring-primary/40"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-zinc-700">Email Address</Label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 rounded-xl border border-zinc-200 placeholder:text-zinc-400 transition-all focus-visible:ring-primary/40"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-zinc-700">Phone Number</Label>
                    <Input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-12 rounded-xl border border-zinc-200 placeholder:text-zinc-400 transition-all focus-visible:ring-primary/40"
                      required
                    />
                  </div>
                  <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 text-[10px] leading-relaxed text-zinc-500 md:text-xs">
                    By clicking &quot;Get Started&quot;, I provide my signature and express consent to be contacted by Wellness Blueprint and its <button type="button" className="underline hover:text-primary">partners</button> at the phone number provided above (including my wireless number if provided) for marketing purposes using an automated telephone dialing system, artificial or pre-recorded voice messages, and/or SMS/MMS text messages. I understand that consent is not a condition of purchase and I can revoke it at any time.
                  </div>
                  
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
                    >
                      {error}
                    </motion.div>
                  )}

                  <Button 
                    type="submit" 
                    className="h-12 w-full rounded-xl text-lg shadow-[0_4px_24px_rgba(0,0,0,0.05)] transition-transform hover:scale-[1.01] md:h-14" 
                    disabled={isSubmitting || !isStep4Valid}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Get My Free Quote"
                    )}
                  </Button>
                </div>
                <button type="button" onClick={prevStep} className="text-sm font-medium text-zinc-500 transition-colors hover:text-primary" disabled={isSubmitting}>
                  &larr; Back
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>

      <div className="border-t bg-gradient-to-r from-zinc-50 to-white px-4 py-4 md:px-8 md:py-5">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Security</span>
              <span className="text-xs font-semibold text-zinc-700">Verified Secure</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden h-8 w-[1px] bg-zinc-200 md:block" />
            <div className="flex items-center gap-1.5 grayscale opacity-50">
              <BadgeCheck className="h-5 w-5" />
              <span className="text-xs font-bold tracking-tight">HIPAA COMPLIANT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
