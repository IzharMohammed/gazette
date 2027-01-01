"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, ArrowRight, MessageCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { services } from "@/data/services";
import { trackEvent } from "@/components/analytics-tracker";
import { whatsappUrl } from "@/lib/utils";

const EXTRA_SERVICE_OPTIONS = [
  "Company Name Change",
  "General Enquiry",
];

export function LeadForm({
  defaultService = "",
  defaultPlan = "",
}: {
  defaultService?: string;
  defaultPlan?: string;
}) {
  const isNameChange =
    defaultService === "Name Change Gazette" ||
    defaultService === "Name Change" ||
    defaultService.toLowerCase().includes("name change");

  const initialService = (() => {
    if (isNameChange) return "Name Change Gazette";
    if (defaultService) return defaultService;
    return "";
  })();

  const [step, setStep] = useState<1 | 2>(1);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [uploadWarning, setUploadWarning] = useState("");
  const [trackingCode, setTrackingCode] = useState("");

  const [formData, setFormData] = useState({
    oldName: "",
    newName: "",
    nameChangeType: "Adult Name Change",
    name: "",
    phone: "",
    email: "",
    city: "",
    service: initialService,
    plan: defaultPlan,
    message: "",
    consent: false,
    company: "",
  });

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const knownServiceTitles = [
    ...services.map((s) => s.shortTitle),
    ...EXTRA_SERVICE_OPTIONS,
  ];
  const hasCustomDefaultService =
    Boolean(defaultService) && !knownServiceTitles.includes(defaultService);

  function validateStep1() {
    const newErrors: Record<string, string> = {};
    if (!formData.oldName.trim()) {
      newErrors.oldName = "Please enter your old name.";
    }
    if (!formData.newName.trim()) {
      newErrors.newName = "Please enter your new name.";
    }
    if (!formData.nameChangeType.trim()) {
      newErrors.nameChangeType = "Please select the type of name change.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function validateSubmissionFields() {
    const newErrors: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    const trimmedEmail = formData.email.trim();

    if (trimmedName.length < 2) {
      newErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (phoneDigits.length < 7 || !/^[+\d()\s-]+$/.test(trimmedPhone)) {
      newErrors.phone = "Please enter a valid 10-digit mobile or WhatsApp number.";
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!isNameChange && !formData.service.trim()) {
      newErrors.service = "Please select the service you require.";
    }
    if (!formData.consent) {
      newErrors.consent = "Please accept the privacy consent to proceed.";
    }
    if (documentFile) {
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
      if (!allowedTypes.includes(documentFile.type)) {
        newErrors.document = "Unsupported file format. Use PDF, JPG, PNG, or WebP.";
      } else if (documentFile.size > 10 * 1024 * 1024) {
        newErrors.document = "File exceeds 10 MB maximum size.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (!validateStep1()) return;
    setErrors({});
    setStep(2);
  }

  function handleBack(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    setErrors({});
    setState("idle");
    setMessage("");
    setStep(1);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "loading") return;

    if (isNameChange && !validateStep1()) {
      setStep(1);
      return;
    }

    if (!validateSubmissionFields()) {
      setState("error");
      setMessage("Please correct the highlighted fields below and try again.");
      return;
    }

    setState("loading");
    setMessage("");
    setUploadWarning("");

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      city: formData.city.trim(),
      service: isNameChange ? "Name Change Gazette" : (formData.service.trim() || "General Enquiry"),
      plan: formData.plan.trim() || undefined,
      message: formData.message.trim(),
      old_name: isNameChange ? formData.oldName.trim() : undefined,
      new_name: isNameChange ? formData.newName.trim() : undefined,
      name_change_type: isNameChange ? formData.nameChangeType.trim() : undefined,
      hasDocument: Boolean(documentFile?.size),
      company: formData.company,
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setState("error");
        setMessage(result.error || "We could not submit your enquiry. Please check your details and try again.");
        return;
      }

      if (documentFile instanceof File && documentFile.size > 0) {
        let registered = false;
        try {
          const signed = await fetch("/api/uploads/sign", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              token: result.uploadToken,
              filename: documentFile.name,
              contentType: documentFile.type,
              size: documentFile.size,
            }),
          });
          const upload = await signed.json().catch(() => ({}));
          if (!signed.ok) {
            setUploadWarning(
              upload.error ||
                "Your enquiry was saved, but direct document upload is temporarily unavailable. You can share your documents via WhatsApp below."
            );
          } else {
            const body = new FormData();
            for (const [name, value] of Object.entries(upload.fields ?? {})) {
              body.set(name, String(value));
            }
            body.set("file", documentFile);
            const stored = await fetch(upload.uploadUrl, upload.fields
              ? { method: "POST", body }
              : { method: "PUT", headers: { "content-type": documentFile.type }, body: documentFile });
            if (!stored.ok) {
              setUploadWarning(
                "Your enquiry was saved, but the file transfer could not complete. Please send your document via WhatsApp below."
              );
            } else {
              const completed = await fetch("/api/uploads/complete", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({
                  token: result.uploadToken,
                  key: upload.key,
                  filename: documentFile.name,
                  contentType: documentFile.type,
                  size: documentFile.size,
                }),
              });
              registered = completed.ok;
              if (!completed.ok) throw new Error("Attachment registration failed");
            }
          }
        } catch {
          setUploadWarning(
            "Your enquiry was saved, but the optional attachment upload failed. You can share documents securely on WhatsApp."
          );
        } finally {
          if (!registered) {
            await fetch("/api/uploads/complete", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ token: result.uploadToken, failed: true }),
              keepalive: true,
            }).catch(() => undefined);
          }
        }
      }

      setState("success");
      setMessage("Thank you! Your enquiry has been received by Gazette360. Our legal documentation specialist will contact you shortly.");
      setTrackingCode(result.trackingCode || "");
      trackEvent("generate_lead", {
        service: payload.service,
        plan: payload.plan || "none",
        page_path: typeof window !== "undefined" ? window.location.pathname : "/",
      });
    } catch {
      setState("error");
      setMessage("Network error while sending your enquiry. Please check your connection or reach us on WhatsApp.");
    }
  }

  function resetForm() {
    setState("idle");
    setStep(1);
    setMessage("");
    setUploadWarning("");
    setTrackingCode("");
    setErrors({});
    setFormData({
      oldName: "",
      newName: "",
      nameChangeType: "Adult Name Change",
      name: "",
      phone: "",
      email: "",
      city: "",
      service: initialService,
      plan: defaultPlan,
      message: "",
      consent: false,
      company: "",
    });
    setDocumentFile(null);
  }

  if (state === "success") {
    const activeService = isNameChange ? "Name Change Gazette" : (formData.service || "Gazette Service");
    const waText = trackingCode
      ? `Hi Gazette360, I just submitted an enquiry for ${activeService}. My Tracking Code is ${trackingCode}. Name: ${formData.name}.`
      : `Hi Gazette360, I just submitted an enquiry for ${activeService}. Name: ${formData.name}.`;

    return (
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-[#edf8f1] p-7 sm:p-8 text-center">
        <CheckCircle2 className="mb-4 text-emerald-700" size={44} />
        <h3 className="font-serif text-2xl font-bold text-black">Enquiry Received</h3>
        <p className="mt-2 text-sm text-zinc-700 max-w-md">{message}</p>

        {trackingCode && (
          <div className="mt-5 rounded-xl border border-emerald-300 bg-white px-6 py-3 shadow-xs">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500">
              Tracking Code
            </span>
            <strong className="font-mono text-lg text-black">{trackingCode}</strong>
          </div>
        )}

        {uploadWarning && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-left text-xs text-amber-900 max-w-md">
            <AlertCircle size={16} className="shrink-0 mt-0.5 text-amber-700" />
            <span>{uploadWarning}</span>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild size="default" className="bg-[#1f9d55] text-white hover:bg-[#178246] font-bold">
            <a href={whatsappUrl(waText)} target="_blank" rel="noreferrer">
              <MessageCircle size={16} /> Continue on WhatsApp
            </a>
          </Button>
          <Button variant="outline" onClick={resetForm}>
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  // Multi-step form for Name Change Gazette
  if (isNameChange) {
    return (
      <form onSubmit={submit} noValidate className="grid gap-4" aria-label="Name Change Gazette Application Form">
        {step === 1 ? (
          <>
            {/* 1. Existing progress bar */}
            <div className="space-y-1.5 mb-2">
              <div className="flex justify-between text-xs font-bold text-black">
                <span>Step 1 of 2: Name Details</span>
                <span className="text-[#8f6a00]">50%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full rounded-full bg-[var(--gold)] transition-all duration-300"
                  style={{ width: "50%" }}
                />
              </div>
            </div>

            {/* 2. Old Name input */}
            <label className="grid gap-2 text-sm font-semibold text-black">
              Old Name
              <Input
                name="oldName"
                value={formData.oldName}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, oldName: e.target.value }));
                  if (errors.oldName) setErrors((prev) => ({ ...prev, oldName: "" }));
                }}
                placeholder="Enter Your Old Name"
                required
              />
              {errors.oldName && (
                <span className="text-xs font-normal text-red-600">{errors.oldName}</span>
              )}
            </label>

            {/* 3. New Name input */}
            <label className="grid gap-2 text-sm font-semibold text-black">
              New Name
              <Input
                name="newName"
                value={formData.newName}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, newName: e.target.value }));
                  if (errors.newName) setErrors((prev) => ({ ...prev, newName: "" }));
                }}
                placeholder="Enter Your New Name"
                required
              />
              {errors.newName && (
                <span className="text-xs font-normal text-red-600">{errors.newName}</span>
              )}
            </label>

            {/* 4. Existing Select Type of Name Change dropdown */}
            <label className="grid gap-2 text-sm font-semibold text-black">
              Select Type of Name Change
              <select
                name="nameChangeType"
                value={formData.nameChangeType}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, nameChangeType: e.target.value }));
                  if (errors.nameChangeType) setErrors((prev) => ({ ...prev, nameChangeType: "" }));
                }}
                required
                className="h-12 rounded-xl border border-[var(--line)] bg-white px-4 text-sm outline-none transition focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/20"
              >
                <option value="" disabled>Select Type of Name Change</option>
                <option value="Adult Name Change">Adult Name Change (Major)</option>
                <option value="Surname Change After Marriage">Surname Change After Marriage</option>
                <option value="Reverting to Maiden Name Post-Divorce">Reverting to Maiden Name Post-Divorce</option>
                <option value="Spelling Correction">Spelling Correction in Official Records</option>
                <option value="Minor Child Name Change">Minor Child Name Change</option>
                <option value="Religion Change">Religion Change</option>
                <option value="Gender Change">Gender Change</option>
                <option value="Other">Other Name Change</option>
              </select>
              {errors.nameChangeType && (
                <span className="text-xs font-normal text-red-600">{errors.nameChangeType}</span>
              )}
            </label>

            {/* 5. Existing Next button */}
            <Button
              type="button"
              onClick={handleNext}
              variant="gold"
              size="lg"
              className="w-full font-bold mt-2"
            >
              Next <ArrowRight size={16} />
            </Button>
          </>
        ) : (
          <>
            {/* Progress bar Step 2 */}
            <div className="space-y-1.5 mb-2">
              <div className="flex justify-between text-xs font-bold text-black">
                <span>Step 2 of 2: Contact Details</span>
                <span className="text-[#8f6a00]">100%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                <div
                  className="h-full rounded-full bg-[var(--gold)] transition-all duration-300"
                  style={{ width: "100%" }}
                />
              </div>
            </div>

            {/* Summary Chip preserving Old Name & New Name */}
            <div className="rounded-xl border border-zinc-200 bg-[var(--cream)] px-4 py-2.5 text-xs flex items-center justify-between">
              <div className="truncate pr-2">
                <span className="text-zinc-500">Name Change: </span>
                <strong className="text-black">{formData.oldName}</strong>
                <span className="text-[#8f6a00] font-bold mx-1.5">→</span>
                <strong className="text-black">{formData.newName}</strong>
                <span className="text-zinc-500 block text-[11px] mt-0.5 truncate">
                  {formData.nameChangeType}
                </span>
              </div>
              <button
                type="button"
                onClick={handleBack}
                className="text-xs font-bold text-[#8f6a00] hover:underline shrink-0 cursor-pointer"
              >
                Edit
              </button>
            </div>

            {/* Contact Details */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-black">
                Full name
                <Input
                  name="name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  minLength={2}
                />
                {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
              </label>
              <label className="grid gap-2 text-sm font-semibold text-black">
                Mobile number
                <Input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  required
                />
                {errors.phone && <span className="text-xs font-normal text-red-600">{errors.phone}</span>}
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-black">
                Email
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                {errors.email && <span className="text-xs font-normal text-red-600">{errors.email}</span>}
              </label>
              <label className="grid gap-2 text-sm font-semibold text-black">
                City
                <Input
                  name="city"
                  value={formData.city}
                  onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
                  autoComplete="address-level2"
                  placeholder="e.g. New Delhi, Hyderabad"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-black">
              Additional Details / Notes
              <Textarea
                name="message"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                maxLength={1200}
                placeholder="Mention any specific purpose (e.g. Passport, Aadhaar, Bank) or questions..."
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-black">
              Supporting document{" "}
              <span className="text-xs font-normal text-[var(--muted)]">
                Optional · PDF, JPG, PNG or WebP · maximum 10 MB
              </span>
              <Input
                name="document"
                type="file"
                accept=".pdf,image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setDocumentFile(file);
                  if (errors.document) setErrors((prev) => ({ ...prev, document: "" }));
                }}
              />
              {errors.document && <span className="text-xs font-normal text-red-600">{errors.document}</span>}
            </label>

            <input
              name="company"
              value={formData.company}
              onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
              className="hidden"
              tabIndex={-1}
              autoComplete="new-password"
              aria-hidden="true"
            />

            <label className="flex items-start gap-2 text-xs leading-5 text-[var(--muted)]">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={(e) => {
                  setFormData((prev) => ({ ...prev, consent: e.target.checked }));
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: "" }));
                }}
                required
                className="mt-1 accent-black"
              />
              <span>I consent to being contacted regarding this enquiry and agree to the Privacy Policy.</span>
            </label>
            {errors.consent && <span className="text-xs text-red-600">{errors.consent}</span>}

            {state === "error" && message && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
                {message}
              </p>
            )}

            <div className="flex gap-3">
              <Button
                type="button"
                onClick={handleBack}
                variant="outline"
                size="lg"
                disabled={state === "loading"}
                className="font-bold px-6"
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="gold"
                size="lg"
                disabled={state === "loading"}
                className="flex-1 font-bold"
              >
                {state === "loading" && <Loader2 className="animate-spin" size={18} />}
                {state === "loading" ? "Submitting..." : "Submit Application"}
              </Button>
            </div>
          </>
        )}
      </form>
    );
  }

  // Standard 1-step controlled enquiry form
  return (
    <form onSubmit={submit} noValidate className="grid gap-4" aria-label="Enquiry form">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-black">
          Full name *
          <Input
            name="name"
            value={formData.name}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
            }}
            autoComplete="name"
            placeholder="Enter your full name"
            required
            minLength={2}
          />
          {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
        </label>
        <label className="grid gap-2 text-sm font-semibold text-black">
          Mobile / WhatsApp number *
          <Input
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
            }}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            required
          />
          {errors.phone && <span className="text-xs font-normal text-red-600">{errors.phone}</span>}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-black">
          Email
          <Input
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => {
              setFormData((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
            }}
            autoComplete="email"
            placeholder="you@example.com"
          />
          {errors.email && <span className="text-xs font-normal text-red-600">{errors.email}</span>}
        </label>
        <label className="grid gap-2 text-sm font-semibold text-black">
          City / State
          <Input
            name="city"
            value={formData.city}
            onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
            autoComplete="address-level2"
            placeholder="e.g. New Delhi, Hyderabad"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-semibold text-black">
        Service required *
        <select
          name="service"
          value={formData.service}
          onChange={(e) => {
            setFormData((prev) => ({ ...prev, service: e.target.value }));
            if (errors.service) setErrors((prev) => ({ ...prev, service: "" }));
          }}
          required
          className="h-12 rounded-xl border border-[var(--line)] bg-white px-4 text-sm outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/20"
        >
          <option value="" disabled>Select a service</option>
          {hasCustomDefaultService && (
            <option value={defaultService}>{defaultService}</option>
          )}
          {services.map((service) => (
            <option key={service.slug} value={service.shortTitle}>
              {service.shortTitle}
            </option>
          ))}
          {EXTRA_SERVICE_OPTIONS.map((extra) => (
            <option key={extra} value={extra}>
              {extra}
            </option>
          ))}
        </select>
        {errors.service && <span className="text-xs font-normal text-red-600">{errors.service}</span>}
      </label>

      <label className="grid gap-2 text-sm font-semibold text-black">
        How can we help?
        <Textarea
          name="message"
          value={formData.message}
          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
          maxLength={1200}
          placeholder="Tell us about your name change, surname update, or publication requirement..."
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-black">
        Supporting document{" "}
        <span className="text-xs font-normal text-[var(--muted)]">
          Optional · PDF, JPG, PNG or WebP · maximum 10 MB
        </span>
        <Input
          name="document"
          type="file"
          accept=".pdf,image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const file = e.target.files?.[0] || null;
            setDocumentFile(file);
            if (errors.document) setErrors((prev) => ({ ...prev, document: "" }));
          }}
        />
        {errors.document && <span className="text-xs font-normal text-red-600">{errors.document}</span>}
      </label>

      <input
        name="company"
        value={formData.company}
        onChange={(e) => setFormData((prev) => ({ ...prev, company: e.target.value }))}
        className="hidden"
        tabIndex={-1}
        autoComplete="new-password"
        aria-hidden="true"
      />

      <label className="flex items-start gap-2 text-xs leading-5 text-[var(--muted)]">
        <input
          type="checkbox"
          name="consent"
          checked={formData.consent}
          onChange={(e) => {
            setFormData((prev) => ({ ...prev, consent: e.target.checked }));
            if (errors.consent) setErrors((prev) => ({ ...prev, consent: "" }));
          }}
          required
          className="mt-1 accent-black"
        />
        <span>I consent to being contacted regarding this enquiry and agree to the Privacy Policy.</span>
      </label>
      {errors.consent && <span className="text-xs text-red-600">{errors.consent}</span>}

      {state === "error" && message && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {message}
        </p>
      )}

      <Button type="submit" variant="gold" size="lg" disabled={state === "loading"} className="font-bold">
        {state === "loading" && <Loader2 className="animate-spin" size={18} />}
        {state === "loading" ? "Submitting..." : "Submit Enquiry"}
      </Button>
    </form>
  );
}
