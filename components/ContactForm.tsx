"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { services } from "@/data/services";
import { brand } from "@/data/branding";
import { type Enquiry, contactSchema } from "@/lib/contact";
import { ArrowUpRight, CircleCheck, LoaderCircle } from "lucide-react";
export default function ContactForm({ initial }: { initial: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: { service: initial },
  });
  const [sent, setSent] = useState(false),
    [error, setError] = useState("");
  async function submit(values: Enquiry) {
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 429) {
        setError(
          "Too many attempts. Please wait ten minutes or contact us directly.",
        );
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw Error();
      reset();
      setSent(true);
    } catch {
      setError(
        "We couldn’t confirm your submission. Your details are still here. Please try again or email us directly.",
      );
    }
  }
  function field(name: keyof Enquiry) {
    return {
      ...register(name),
      id: name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }
  function alert(name: keyof Enquiry) {
    return (
      errors[name] && (
        <span className="error" id={name + "-error"} role="alert">
          {errors[name]?.message}
        </span>
      )
    );
  }
  return (
    <div className="form-panel" id="enquiry">
      {sent ? (
        <div role="status">
          <CircleCheck className="mb-6" size={40} />
          <h2>Enquiry sent.</h2>
          <p>Thanks for sharing your project with {brand.name}.</p>
          <button className="textlink" onClick={() => setSent(false)}>
            Send another enquiry
          </button>
        </div>
      ) : (
        <form
          method="post"
          action="/api/contact"
          onSubmit={handleSubmit(submit)}
          noValidate
          aria-busy={isSubmitting}
        >
          <h2>Tell us about your project.</h2>
          <noscript>
            Enable JavaScript to use this form or contact us directly by email,
            phone or WhatsApp.
          </noscript>
          <label>
            Full name
            <input
              {...field("name")}
              required
              autoComplete="name"
              maxLength={100}
            />
            {alert("name")}
          </label>
          <label>
            Email
            <input
              {...field("email")}
              required
              type="email"
              autoComplete="email"
              maxLength={254}
            />
            {alert("email")}
          </label>
          <label>
            Phone
            <input
              {...field("phone")}
              required
              type="tel"
              autoComplete="tel"
              maxLength={28}
            />
            {alert("phone")}
          </label>
          <label>
            Service required
            <select {...field("service")} defaultValue={initial} required>
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
              <option value="unsure">Help me choose</option>
            </select>
            {alert("service")}
          </label>
          <label className="wide">
            Project description
            <textarea
              {...field("description")}
              required
              rows={4}
              maxLength={4000}
              placeholder="What are you looking to create?"
            />
            {alert("description")}
          </label>
          <label className="wide">
            Estimated budget (optional)
            <input
              {...field("budget")}
              maxLength={100}
              placeholder="Amount or range, including currency"
            />
            {alert("budget")}
          </label>
          <label className="wide">
            Additional message (optional)
            <textarea {...field("message")} rows={2} maxLength={2000} />
            {alert("message")}
          </label>
          <input
            hidden
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            {...register("website")}
          />
          {error && (
            <div role="alert" className="error wide">
              {error} <a href={brand.mail}>{brand.email}</a>
            </div>
          )}
          <button type="submit" className="action wide" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                Sending… <LoaderCircle className="animate-spin" size={18} />
              </>
            ) : (
              <>
                Send enquiry <ArrowUpRight size={18} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
