"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Send } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import { useState } from "react";

export default function Contact() {
  const ref = useScrollReveal<HTMLElement>();
  const emptyForm = { firstName: "", lastName: "", email: "", message: "", company: "" };
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorCode, setErrorCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorCode(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => null)) as
        | { code?: string; error?: string; message?: string }
        | null;

      if (!response.ok) {
        const error = new Error(data?.error ?? "Contact request failed") as Error & {
          code?: string;
        };
        error.code = data?.code;
        throw error;
      }

      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      setErrorCode(
        error instanceof Error && "code" in error
          ? ((error as { code?: string }).code ?? null)
          : null,
      );
      setStatus("error");
    }
  };

  const errorMessage =
    errorCode === "EMAIL_NOT_CONFIGURED"
      ? "Layanan email belum terkonfigurasi. Silakan hubungi saya langsung via email di alifmassastronugroho@gmail.com."
      : errorCode === "VALIDATION_ERROR" || errorCode === "INVALID_BODY"
        ? "Data belum valid. Periksa kembali nama, alamat email, dan pesan Anda."
        : errorCode === "EMAIL_SEND_FAILED"
          ? "Pesan gagal terkirim dari layanan email. Silakan coba lagi beberapa saat atau email langsung ke alifmassastronugroho@gmail.com."
          : "Pesan belum terkirim. Silakan coba lagi.";

  return (
    <section id="contact" ref={ref} className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
        {}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
            <span className="text-xs tracking-[3px] text-accent font-semibold">LET&apos;S CONNECT</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-5xl font-extrabold leading-tight mb-6">
            Mari membangun sesuatu yang bermakna.
          </h2>
          <div className="w-20 h-1 bg-accent mb-6"></div>

          <p className="text-muted text-base sm:text-lg leading-7 sm:leading-8 mb-12 max-w-xl text-pretty">
            Punya ide, proyek, atau sekadar ingin terhubung? <br className="hidden sm:block" />
            Jangan ragu untuk menghubungi saya.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
            <div className="h-px w-12 bg-border shrink-0"></div>
            <span className="text-[10px] sm:text-xs tracking-[0.18em] text-muted font-mono uppercase leading-relaxed break-words">
              ALIF MAS SASTRO NUGROHO / AVAILABLE FOR NEW PROJECTS
            </span>
          </div>

          <div className="flex gap-3 mb-4">
            {[
              { icon: "github" as const, href: "https://github.com/alifmassastronugroho" },
              { icon: "linkedin" as const, href: "https://www.linkedin.com/in/alif-mas-sastro-nugroho-0886b2425/" },
              { icon: "instagram" as const, href: "https://www.instagram.com/amsn_serve/" },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border-2 border-border flex items-center justify-center hover:border-primary hover:bg-primary hover:text-white transition-all"
              >
                <SocialIcon name={Icon} size={18} />
              </a>
            ))}
          </div>

          <p className="text-sm text-muted flex items-center gap-2">
            <Mail size={14} /> alifmassastronugroho@gmail.com
          </p>
        </div>

        {}
        <div className="bg-bg rounded-3xl p-10 border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Mail size={14} className="text-accent" />
            <span className="text-xs tracking-[3px] text-accent font-semibold">START A CONVERSATION</span>
          </div>

          <h3 className="text-3xl font-bold mb-2">Tell me about your idea.</h3>
          <p className="text-sm text-muted mb-8">Isi detail di bawah ini dan saya akan menghubungi Anda kembali.</p>

          {status !== "idle" && (
            <p
              aria-live="polite"
              className={`mb-6 text-sm ${status === "success" ? "text-green-700" : status === "error" ? "text-red-700" : "text-muted"}`}
            >
              {status === "sending" && "Mengirim pesan..."}
              {status === "success" && "Pesan berhasil terkirim. Terima kasih sudah menghubungi saya."}
              {status === "error" && errorMessage}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Honeypot anti-spam: disembunyikan dari pengguna asli, wajib tetap kosong. */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold mb-2 block">First name</label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  placeholder="Your first name"
                  className="w-full bg-transparent border-b-2 border-border py-2 focus:border-accent outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold mb-2 block">Last name</label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  placeholder="Your last name"
                  className="w-full bg-transparent border-b-2 border-border py-2 focus:border-accent outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold mb-2 block">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email address"
                className="w-full bg-transparent border-b-2 border-border py-2 focus:border-accent outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold mb-2 block flex justify-between">
                <span>Message</span>
                <span className="text-muted">{form.message.length}</span>
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me what you're thinking..."
                rows={5}
                className="w-full bg-white rounded-xl border border-border p-4 focus:border-accent outline-none transition-colors resize-none"
                required
              ></textarea>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                <span className="text-[11px] sm:text-xs tracking-[0.12em] text-muted font-semibold">
                  USUALLY REPLIES VIA EMAIL
                </span>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="px-5 py-2.5 text-sm whitespace-nowrap bg-primary text-white rounded-full font-semibold flex items-center gap-1.5 hover:bg-accent transition-colors"
              >
                {status === "sending" ? "SENDING..." : "SEND MESSAGE"} <Send size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}