import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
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
    <section id="contact" className="py-20 px-5 md:px-10 border-t border-cyan-500/15">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-xs font-mono-code font-semibold mb-4">
            <Mail className="w-3.5 h-3.5" /> GET IN TOUCH
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-white">
            LET&apos;S WORK{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              TOGETHER
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
            Open to full-time roles, freelance mobile/web projects, and collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Reveal direction="left" delay={60}>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hud-card rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-400/25">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[11px] font-mono-code text-cyan-400 uppercase tracking-wider block">
                    Email
                  </span>
                  <span className="text-white font-semibold text-sm sm:text-base truncate block">
                    {personalInfo.email}
                  </span>
                </div>
              </a>
            </Reveal>

            <Reveal direction="left" delay={140}>
              <a
                href={personalInfo.phoneHref}
                className="hud-card rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="p-3 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-400/25">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-code text-purple-400 uppercase tracking-wider block">
                    Phone / WhatsApp
                  </span>
                  <span className="text-white font-semibold text-sm sm:text-base block">
                    {personalInfo.phone}
                  </span>
                </div>
              </a>
            </Reveal>

            <Reveal direction="left" delay={220}>
              <div className="hud-card rounded-2xl p-5 flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-400/25">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono-code text-emerald-400 uppercase tracking-wider block">
                    Base Location
                  </span>
                  <p className="text-white font-semibold text-sm sm:text-base">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="left" delay={280}>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/50 text-white font-semibold transition flex items-center justify-center gap-2 text-sm"
                >
                  <GithubIcon className="w-4 h-4 text-cyan-400" /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400/50 text-white font-semibold transition flex items-center justify-center gap-2 text-sm"
                >
                  <LinkedinIcon className="w-4 h-4 text-purple-400" /> LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" delay={120} className="lg:col-span-7">
            <div className="hud-card rounded-3xl p-6 md:p-8">
              <h3 className="font-display text-xl font-bold text-white mb-5">
                SEND_TRANSMISSION
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-400/35 text-center animate-fadeIn">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                  <h4 className="font-display text-xl font-bold text-white mb-1.5">
                    TRANSMISSION_RECEIVED
                  </h4>
                  <p className="text-emerald-300 text-sm">
                    Thank you! I&apos;ll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono-code text-cyan-400 uppercase tracking-wider mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Alex Smith"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono-code text-cyan-400 uppercase tracking-wider mb-1.5"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="e.g. alex@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[11px] font-mono-code text-cyan-400 uppercase tracking-wider mb-1.5"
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
                      placeholder="Project Discussion / Freelance / Hiring"
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono-code text-cyan-400 uppercase tracking-wider mb-1.5"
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
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-display font-bold text-sm uppercase tracking-wider disabled:opacity-50 hover:brightness-110 transition flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                  >
                    {isSending ? (
                      "TRANSMITTING..."
                    ) : (
                      <>
                        Send Transmission <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
