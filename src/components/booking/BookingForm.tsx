"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronRight, ChevronLeft, Loader2, CheckCircle, Mail } from "lucide-react";
import { api, type Package, type BookingOut } from "@/lib/api";
import { cn, formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

const schema = z.object({
  package_id: z.string().min(1, "Select a package"),
  date: z.string().min(1, "Select a date"),
  slot: z.string().min(1, "Select a time slot"),
  audience: z.enum(["LOCAL", "FOREIGN"]),
  adults: z.number().min(1).max(20),
  children: z.number().min(0).max(20),
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(9, "Enter a valid phone number"),
  promo_code: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const STEPS = ["Package", "Date & Time", "Guests", "Details", "Confirm"];

export default function BookingForm({
  packages,
  defaultPackageId,
}: {
  packages: Package[];
  defaultPackageId?: string;
}) {
  const [step, setStep] = useState(0);
  const [booking, setBooking] = useState<BookingOut | null>(null);
  const [otp, setOtp] = useState("");
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      package_id: defaultPackageId ?? packages[0]?.id ?? "",
      audience: "FOREIGN",
      adults: 2,
      children: 0,
    },
  });

  const selectedPkgId = watch("package_id");
  const selectedPkg = packages.find((p) => p.id === selectedPkgId);
  const audience = watch("audience");
  const adults = watch("adults");
  const children = watch("children");
  const selectedDate = watch("date");

  const getBasePrice = (pkg: Package) =>
    pkg.pricing.find((p) => p.audience === audience && p.age_group === "ADULT");
  const getChildPrice = (pkg: Package) =>
    pkg.pricing.find((p) => p.audience === audience && p.age_group === "CHILD");

  const estimatedTotal = selectedPkg
    ? (getBasePrice(selectedPkg)?.amount ?? 0) * adults +
      (getChildPrice(selectedPkg)?.amount ?? 0) * children
    : 0;

  const stepFields: (keyof FormData)[][] = [
    ["package_id"],
    ["date", "slot"],
    ["audience", "adults", "children"],
    ["name", "email", "phone"],
    [],
  ];

  const nextStep = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid && step < STEPS.length - 1) setStep(step + 1);
  };

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const pkg = packages.find((p) => p.id === data.package_id);
      const created = await api.bookings.create({
        package_slug: pkg?.slug ?? data.package_id,
        date: data.date,
        slot: data.slot,
        guests: { adults: data.adults, children: data.children, audience: data.audience },
        contact: { name: data.name, email: data.email, phone: data.phone },
        promo_code: data.promo_code || undefined,
        captcha_token: "web-form-ok",
      });
      setBooking(created);
      setStep(5);
      toast.success("Booking created! Check your email for the verification code.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const verifyOtp = async () => {
    if (!booking || !otp) return;
    setOtpVerifying(true);
    try {
      await api.bookings.verifyEmail(booking.id, otp);
      setOtpVerified(true);
      toast.success("Email verified! Your booking is submitted.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Invalid OTP.");
    } finally {
      setOtpVerifying(false);
    }
  };

  if (step === 5 && booking) {
    return (
      <div className="glass-card p-8 max-w-lg mx-auto text-center">
        {otpVerified ? (
          <>
            <div className="w-16 h-16 bg-leaf-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-leaf-green" />
            </div>
            <h3 className="font-display text-2xl font-bold text-cream mb-2">Booking Confirmed!</h3>
            <p className="text-cream/60 mb-4">
              Reference: <span className="text-sun-yellow font-mono font-bold">{booking.reference}</span>
            </p>
            <p className="text-cream/50 text-sm">We&apos;ll reach out via WhatsApp shortly. See you on the river!</p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-sun-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-sun-yellow" />
            </div>
            <h3 className="font-display text-2xl font-bold text-cream mb-2">Verify Your Email</h3>
            <p className="text-cream/60 mb-6">Enter the 6-digit code sent to your email.</p>
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="000000"
              className="input-field text-center text-2xl tracking-[0.5em] font-mono mb-4"
            />
            <button
              onClick={verifyOtp}
              disabled={otp.length !== 6 || otpVerifying}
              className="btn-primary w-full justify-center mb-3"
            >
              {otpVerifying && <Loader2 className="w-4 h-4 animate-spin" />}
              Verify &amp; Confirm
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-1 mb-8">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1 flex-1">
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold",
                  i < step ? "step-done" : i === step ? "step-active" : "step-inactive"
                )}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span className={cn("text-xs hidden md:block", i === step ? "text-sun-yellow" : "text-cream/30")}>
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn("flex-1 h-px", i < step ? "bg-leaf-green" : "bg-white/10")} />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {step === 0 && (
          <div className="space-y-3">
            <h3 className="font-display text-xl text-cream font-bold">Choose Your Adventure</h3>
            {packages.map((pkg) => (
              <label
                key={pkg.id}
                className={cn(
                  "flex items-center gap-4 p-4 rounded-xl border cursor-pointer",
                  selectedPkgId === pkg.id ? "border-sun-yellow bg-sun-yellow/5" : "border-white/10"
                )}
              >
                <input type="radio" value={pkg.id} {...register("package_id")} className="hidden" />
                <div className="flex-1">
                  <div className="font-semibold text-cream">{pkg.title}</div>
                  <div className="text-cream/50 text-sm">{pkg.summary}</div>
                </div>
              </label>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">When Are You Coming?</h3>
            <input type="date" min={new Date().toISOString().split("T")[0]} className="input-field" {...register("date")} />
            {selectedPkg && selectedDate && (
              <div className="grid grid-cols-3 gap-2">
                {(selectedPkg.slots.length ? selectedPkg.slots : ["08:00", "12:00", "15:00"]).map((slot) => (
                  <label
                    key={slot}
                    className={cn(
                      "px-4 py-3 rounded-xl border text-center cursor-pointer text-sm font-medium",
                      watch("slot") === slot ? "border-sun-yellow bg-sun-yellow/10 text-sun-yellow" : "border-white/10 text-cream/60"
                    )}
                  >
                    <input type="radio" value={slot} {...register("slot")} className="hidden" />
                    {slot}
                  </label>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">Guest Details</h3>
            <div className="grid grid-cols-2 gap-3">
              {(["LOCAL", "FOREIGN"] as const).map((a) => (
                <label
                  key={a}
                  className={cn(
                    "px-4 py-3 rounded-xl border text-center cursor-pointer",
                    audience === a ? "border-sun-yellow bg-sun-yellow/10 text-sun-yellow font-semibold" : "border-white/10 text-cream/60"
                  )}
                >
                  <input type="radio" value={a} {...register("audience")} className="hidden" />
                  {a === "LOCAL" ? "Local (LKR)" : "Foreign (USD)"}
                </label>
              ))}
            </div>
            {(["adults", "children"] as const).map((key) => (
              <div key={key} className="flex items-center justify-between">
                <span className="capitalize text-cream/70 text-sm">{key}</span>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setValue(key, Math.max(key === "adults" ? 1 : 0, watch(key) - 1))} className="w-9 h-9 rounded-lg border border-white/15">−</button>
                  <span className="w-8 text-center font-bold">{watch(key)}</span>
                  <button type="button" onClick={() => setValue(key, watch(key) + 1)} className="w-9 h-9 rounded-lg border border-white/15">+</button>
                </div>
              </div>
            ))}
            {selectedPkg && estimatedTotal > 0 && (
              <div className="p-4 bg-sun-yellow/10 border border-sun-yellow/30 rounded-xl text-sun-yellow font-bold">
                Estimated Total: {formatPrice(estimatedTotal, getBasePrice(selectedPkg)?.currency ?? "LKR")}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h3 className="font-display text-xl text-cream font-bold">Your Contact Details</h3>
            <input type="text" placeholder="Full Name" className="input-field" {...register("name")} />
            {errors.name && <p className="text-red-400 text-xs">{errors.name.message}</p>}
            <input type="email" placeholder="Email Address" className="input-field" {...register("email")} />
            {errors.email && <p className="text-red-400 text-xs">{errors.email.message}</p>}
            <input type="tel" placeholder="Phone / WhatsApp" className="input-field" {...register("phone")} />
            {errors.phone && <p className="text-red-400 text-xs">{errors.phone.message}</p>}
            <input type="text" placeholder="Promo Code (optional)" className="input-field" {...register("promo_code")} />
          </div>
        )}

        {step === 4 && selectedPkg && (
          <div className="space-y-3">
            <h3 className="font-display text-xl text-cream font-bold">Booking Summary</h3>
            <div className="bg-charcoal-600 rounded-xl p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-cream/40">Package</span><span>{selectedPkg.title}</span></div>
              <div className="flex justify-between"><span className="text-cream/40">Date &amp; Time</span><span>{watch("date")} · {watch("slot")}</span></div>
              <div className="flex justify-between"><span className="text-cream/40">Guests</span><span>{watch("adults")}A + {watch("children")}C</span></div>
              <div className="flex justify-between"><span className="text-cream/40">Guest</span><span>{watch("name")}</span></div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mt-8 pt-5 border-t border-white/5">
          <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn("btn-outline", step === 0 && "invisible")}>
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          {step < 4 ? (
            <button type="button" onClick={nextStep} className="btn-primary">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
              Confirm Booking
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
