import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check } from "lucide-react";
import FadeIn from "./FadeIn";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore if clipboard permission is unavailable
    }
  };

  const openMailtoFallback = () => {
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject || "Portfolio Contact Inquiry"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${personalInfo.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Name: formData.name,
            Email: formData.email,
            Subject: formData.subject || "Portfolio Contact Form Inquiry",
            Message: formData.message,
          }),
        }
      );

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        openMailtoFallback();
      }
    } catch {
      openMailtoFallback();
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-5 sm:px-8 border-t border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <FadeIn variant="heading" className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 block mb-2">
            Get in Touch
          </span>
          <h2 className="font-heading text-3xl font-bold text-white">
            Let&apos;s{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-rose-400 text-gradient-animate">
              Work Together
            </span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Open to full-time roles, freelance mobile/web projects, and collaborations.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <FadeIn delay={60} className="lg:col-span-5 space-y-3.5">
            <div className="surface-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 min-w-0 flex-1"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/15 text-cyan-300 border border-cyan-400/20 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-xs text-cyan-300 block">Email</span>
                  <span className="text-sm sm:text-base font-medium text-white truncate block">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-medium text-slate-300 hover:text-white transition-colors inline-flex items-center gap-1.5 flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={personalInfo.phoneHref}
              className="surface-card rounded-2xl p-4 flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/15 text-violet-300 border border-violet-400/20 flex-shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-violet-300 block">Phone / WhatsApp</span>
                <span className="text-sm sm:text-base font-medium text-white block">
                  {personalInfo.phone}
                </span>
              </div>
            </a>

            <div className="surface-card rounded-2xl p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/15 text-emerald-300 border border-emerald-400/20 flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-emerald-300 block">Location</span>
                <span className="text-sm sm:text-base font-medium text-white block">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-xl bg-white/5 border border-cyan-400/25 hover:border-cyan-400/60 text-slate-100 font-medium transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <GithubIcon className="w-4 h-4 text-cyan-400" /> GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 rounded-xl bg-white/5 border border-violet-400/25 hover:border-violet-400/60 text-slate-100 font-medium transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <LinkedinIcon className="w-4 h-4 text-violet-400" /> LinkedIn
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={140} className="lg:col-span-7 surface-card rounded-2xl overflow-hidden">
            <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-violet-500 to-rose-500" />
            <div className="p-6 sm:p-8">
              <h3 className="font-heading text-lg font-bold text-white mb-5">
                Send a Message
              </h3>

              {submitted ? (
                <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-center animate-fadeIn">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                  <h4 className="font-heading text-lg font-bold text-white mb-1">
                    Message Sent
                  </h4>
                  <p className="text-emerald-300 text-sm">
                    Thank you for reaching out. I&apos;ll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Project discussion, freelance, or hiring"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell me about your project or opportunity..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition-colors text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white font-semibold text-sm disabled:opacity-50 hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
                  >
                    {isSending ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
