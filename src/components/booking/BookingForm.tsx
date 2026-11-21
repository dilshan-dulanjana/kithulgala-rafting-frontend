"use client";
import React, { useState, useEffect } from "react";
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

interface BookingFormProps {
  packages: Package[];
  defaultPackageId?: string;
}

const STEPS = ["Package", "Date & Time", "Guests", "Details", "Confirm"];

export default function BookingForm({ packages, defaultPackageId }: BookingFormProps) {
  const [step, setStep] = useState(0);
  const [booking, setBooking] = useState<BookingOut | null>(null);
  const [otp, setOtp] = useState("");
  const [otpVerifying, setOtpVerifying] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      package_id: defaultPackageId ?? "",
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

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    try {
      const created = await api.bookings.create({
        package_id: data.package_id,
        date: data.date,
        slot: data.slot,
        guests: { adults: data.adults, children: data.children },
        contact: { name: data.name, email: data.email, phone: data.phone },
        audience: data.audience,
        promo_code: data.promo_code || undefined,
      });
      setBooking(created);
      setStep(5); // OTP step
      toast.success("Booking created! Check your email for verification code.");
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
      toast.success("Email verified! Your booking is confirmed.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Invalid OTP. Please try again.");
    } finally {
      setOtpVerifying(false);
    }
  };

  const resendOtp = async () => {
    if (!booking) return;
    try {
      await api.bookings.resendOtp(booking.id);
      toast.success("OTP resent to your email.");
    } catch {
      toast.error("Could not resend OTP. Please wait a moment.");
    }
  };

  if (step === 5 && booking) {
    // OTP verification
    return (
      <div className="glass-card p-8 max-w-lg mx-auto text-center">
        {otpVerified ? (
          <>
            <div className="w-16 h-16 bg-leaf-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-leaf-green" />
            </div>
            <h3 className="font-display text-2xl font-bold text-cream mb-2">Booking Confirmed! 🎉</h3>
            <p className="text-cream/60 mb-4">Reference: <span className="text-sun-yellow font-mono font-bold">{booking.reference}</span></p>
            <p className="text-cream/50 text-sm">We'll contact you via WhatsApp to finalize details. See you on the river!</p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-sun-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-sun-yellow" />
            </div>
            <h3 className="font-display text-2xl font-bold text-cream mb-2">Verify Your Email</h3>
            <p className="text-cream/60 mb-6">
              We sent a 6-digit code to your email. Enter it below to confirm your booking.
            </p>
            <div className="mb-4">
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="input-field text-center text-2xl tracking-[0.5em] font-mono"
              />
            </div>
            <button
              onClick={verifyOtp}
              disabled={otp.length !== 6 || otpVerifying}
              className="btn-primary w-full justify-center mb-3"
            >
              {otpVerifying && <Loader2 className="w-4 h-4 animate-spin" />}
              Verify & Confirm Booking
            </button>
            <button onClick={resendOtp} className="text-cream/40 hover:text-sun-yellow text-sm transition-colors">
              Resend code
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 max-w-2xl mx-auto">
      {/* Progress steps */}
      <div className="flex items-center gap-1 mb-8">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1 flex-1">
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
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
              <div className={cn("flex-1 h-px transition-all", i < step ? "bg-leaf-green" : "bg-white/10")} />
            )}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 0 – Select Package */}
        {step === 0 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">Choose Your Adventure</h3>
            <div className="grid gap-3">
              {packages.map((pkg) => {
                const price = pkg.pricing.find((p) => p.audience === "FOREIGN" && p.age_group === "ADULT");
                return (
                  <label
                    key={pkg.id}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all",
                      selectedPkgId === pkg.id
                        ? "border-sun-yellow bg-sun-yellow/5"
                        : "border-white/10 hover:border-white/20"
                    )}
                  >
                    <input type="radio" value={pkg.id} {...register("package_id")} className="hidden" />
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                        selectedPkgId === pkg.id ? "border-sun-yellow" : "border-white/30"
                      )}
                    >
                      {selectedPkgId === pkg.id && <div className="w-2.5 h-2.5 bg-sun-yellow rounded-full" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-cream">{pkg.title}</div>
                      <div className="text-cream/50 text-sm truncate">{pkg.summary}</div>
                    </div>
                    {price && (
                      <div className="text-sun-yellow font-bold text-sm flex-shrink-0">
                        {formatPrice(price.amount, price.currency)}
                      </div>
                    )}
                  </label>
                );
              })}
            </div>
            {errors.package_id && <p className="text-red-400 text-sm">{errors.package_id.message}</p>}
          </div>
        )}

        {/* Step 1 – Date & Slot */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">When Are You Coming?</h3>
            <div>
              <label className="text-cream/60 text-sm mb-1.5 block">Select Date</label>
              <input
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="input-field"
                {...register("date")}
              />
              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
            </div>
            {selectedPkg && selectedDate && (
              <div>
                <label className="text-cream/60 text-sm mb-1.5 block">Select Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                  {selectedPkg.slots.map((slot) => (
                    <label
                      key={slot}
                      className={cn(
                        "px-4 py-3 rounded-xl border text-center cursor-pointer transition-all text-sm font-medium",
                        watch("slot") === slot
                          ? "border-sun-yellow bg-sun-yellow/10 text-sun-yellow"
                          : "border-white/10 text-cream/60 hover:border-white/30"
                      )}
                    >
                      <input type="radio" value={slot} {...register("slot")} className="hidden" />
                      {slot}
                    </label>
                  ))}
                </div>
                {errors.slot && <p className="text-red-400 text-xs mt-1">{errors.slot.message}</p>}
              </div>
            )}
          </div>
        )}

        {/* Step 2 – Guests */}
        {step === 2 && (
          <div className="space-y-5">
            <h3 className="font-display text-xl text-cream font-bold">Guest Details</h3>

            {/* Audience */}
            <div>
              <label className="text-cream/60 text-sm mb-2 block">Pricing Type</label>
              <div className="grid grid-cols-2 gap-3">
                {(["LOCAL", "FOREIGN"] as const).map((a) => (
                  <label
                    key={a}
                    className={cn(
                      "px-4 py-3 rounded-xl border text-center cursor-pointer transition-all",
                      audience === a
                        ? "border-sun-yellow bg-sun-yellow/10 text-sun-yellow font-semibold"
                        : "border-white/10 text-cream/60 hover:border-white/30"
                    )}
                  >
                    <input type="radio" value={a} {...register("audience")} className="hidden" />
                    {a === "LOCAL" ? "🇱🇰 Local (LKR)" : "🌍 Foreign (USD)"}
                  </label>
                ))}
              </div>
            </div>

            {/* Adults & Children */}
            {[
              { key: "adults" as const, label: "Adults", min: 1 },
              { key: "children" as const, label: "Children (under 12)", min: 0 },
            ].map(({ key, label, min }) => (
              <div key={key}>
                <label className="text-cream/60 text-sm mb-2 block">{label}</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setValue(key, Math.max(min, (watch(key) as number) - 1))}
                    className="w-10 h-10 rounded-xl border border-white/10 hover:border-sun-yellow/50 text-cream hover:text-sun-yellow transition-all font-bold text-lg"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-bold text-cream text-xl">
                    {watch(key)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setValue(key, (watch(key) as number) + 1)}
                    className="w-10 h-10 rounded-xl border border-white/10 hover:border-sun-yellow/50 text-cream hover:text-sun-yellow transition-all font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

            {/* Price estimate */}
            {selectedPkg && estimatedTotal > 0 && (
              <div className="p-4 bg-sun-yellow/10 border border-sun-yellow/30 rounded-xl">
                <div className="text-sun-yellow font-bold text-lg">
                  Estimated Total: {formatPrice(estimatedTotal, getBasePrice(selectedPkg)?.currency ?? "LKR")}
                </div>
                <div className="text-cream/50 text-xs mt-1">Final price calculated at checkout</div>
              </div>
            )}
          </div>
        )}

        {/* Step 3 – Contact */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">Your Contact Details</h3>
            {[
              { name: "name" as const, label: "Full Name", type: "text", placeholder: "John Doe" },
              { name: "email" as const, label: "Email Address", type: "email", placeholder: "john@example.com" },
              { name: "phone" as const, label: "Phone / WhatsApp", type: "tel", placeholder: "+94 77 123 4567" },
            ].map(({ name, label, type, placeholder }) => (
              <div key={name}>
                <label className="text-cream/60 text-sm mb-1.5 block">{label}</label>
                <input type={type} placeholder={placeholder} className="input-field" {...register(name)} />
                {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name]?.message}</p>}
              </div>
            ))}
            <div>
              <label className="text-cream/60 text-sm mb-1.5 block">Promo Code (optional)</label>
              <input type="text" placeholder="ADVENTURE10" className="input-field" {...register("promo_code")} />
            </div>
          </div>
        )}

        {/* Step 4 – Summary */}
        {step === 4 && selectedPkg && (
          <div className="space-y-4">
            <h3 className="font-display text-xl text-cream font-bold">Booking Summary</h3>
            <div className="bg-charcoal-600 rounded-xl p-5 space-y-3">
              {[
                { label: "Package", value: selectedPkg.title },
                { label: "Date", value: watch("date") },
                { label: "Time", value: watch("slot") },
                { label: "Adults", value: watch("adults").toString() },
                { label: "Children", value: watch("children").toString() },
                { label: "Name", value: watch("name") },
                { label: "Email", value: watch("email") },
                { label: "Phone", value: watch("phone") },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-cream/40">{label}</span>
                  <span className="text-cream font-medium">{value}</span>
                </div>
              ))}
              <div className="river-divider" />
              <div className="flex justify-between font-bold">
                <span className="text-cream/60">Estimated Total</span>
                <span className="text-sun-yellow text-lg">
                  {formatPrice(estimatedTotal, getBasePrice(selectedPkg)?.currency ?? "LKR")}
                </span>
              </div>
            </div>
            <p className="text-cream/40 text-xs">
              A verification code will be sent to your email. Your booking will be confirmed upon email verification and admin approval.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-5 border-t border-white/5">
          <button
            type="button"
            onClick={prevStep}
            className={cn("btn-outline", step === 0 && "invisible")}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          {step < 4 ? (
            <button type="button" onClick={nextStep} className="btn-primary">
              Next <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
              ) : (
                <>Confirm Booking <CheckCircle className="w-4 h-4" /></>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
