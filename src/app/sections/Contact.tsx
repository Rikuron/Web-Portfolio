"use client";

import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaDownload, FaSpinner, FaPaperPlane, FaCheck, FaCopy } from "react-icons/fa";
import { socialMedia, resumeHref } from "../utils/socmed";
import emailjs from "@emailjs/browser";
import SectionHeading from "../components/SectionHeading";
import { trackSpotlight } from "../utils/spotlight";

const inputClass = "peer w-full rounded-md border border-line-strong bg-bg/70 px-4 pt-6 pb-2.5 text-fg outline-none transition-colors placeholder-transparent focus:border-accent";
const labelClass = "pointer-events-none absolute left-4 top-4 text-sm text-muted transition-all duration-200 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px]";

const FloatingField = ({ name, label, type = "text", textarea = false }: { name: string; label: string; type?: string; textarea?: boolean }) => (
  <div className="relative">
    {textarea ? (
      <textarea id={name} name={name} placeholder={label} required rows={6} className={`${inputClass} resize-none`} />
    ) : (
      <input id={name} type={type} name={name} placeholder={label} required className={inputClass} />
    )}
    <label htmlFor={name} className={labelClass}>{label}</label>
  </div>
);

const Contact = () => {
  const form = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState('')
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(id);
  }, [toast]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!form.current) return

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )

      setSubmitStatus("success")
      setStatusMessage("Email sent successfully! I'll get back to you soon.")
      form.current.reset()
    } catch (error) {
      console.error("Error sending email:", error)
      setSubmitStatus("error")
      setStatusMessage("Failed to send email. Please try again or contact me directly through my socials.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const copy = (text: string, message: string) => {
    navigator.clipboard.writeText(text)
    setToast(message)
  }

  return (
    <section id="contact" className="relative isolate mx-auto mb-24 max-w-6xl px-4 md:px-8">
      {/* Grainy brand gradient, full-bleed behind the section */}
      <div aria-hidden className="grainy-gradient pointer-events-none absolute -inset-y-24 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden" />
      <SectionHeading
        sheet={4}
        label="Contact"
        title="Let's build something"
        description="Need a website, an app, or an ML-powered feature? Send me a message, or reach me on any of the channels below."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Direct channels */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={trackSpotlight}
          className="spotlight flex flex-col gap-6 rounded-xl border border-line-strong bg-bg-elevated/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8"
        >
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">Email</p>
            <div className="flex items-center gap-2">
              <a href="mailto:josheugenio65@gmail.com" className="text-lg font-medium text-fg break-all transition-colors hover:text-accent md:text-xl">
                josheugenio65@gmail.com
              </a>
              <button
                onClick={() => copy("josheugenio65@gmail.com", "Email copied to clipboard")}
                aria-label="Copy email address"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-muted transition hover:bg-card hover:text-fg cursor-pointer"
              >
                <FaCopy size={13} />
              </button>
            </div>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">Socials</p>
            <div className="grid grid-cols-2 gap-2">
              {socialMedia.map((social) => {
                const IconComponent = social.logo
                const content = (
                  <>
                    <IconComponent className={`text-xl transition-colors ${social.hoverColor}`} />
                    <span className="text-sm">{social.name}</span>
                  </>
                )
                const cls = "group flex items-center gap-3 rounded-md border border-line-strong bg-bg/50 px-4 py-3 text-fg/80 transition hover:-translate-y-0.5 hover:border-line-strong hover:text-fg cursor-pointer"

                // Discord has no public profile URL, so copy the username instead
                if (social.name === "Discord") {
                  return (
                    <button key={social.name} onClick={() => copy(`${social.username}`, `Discord username copied: ${social.username}`)} className={cls} title="Click to copy Josh's Discord username">
                      {content}
                    </button>
                  )
                }

                return (
                  <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${social.name}`} className={cls}>
                    {content}
                  </a>
                )
              })}
            </div>
          </div>

          <a
            href={resumeHref}
            download="Josh_Eugenio_Resume.pdf"
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-md border border-line-strong px-5 py-3 font-medium text-fg transition hover:border-accent-2 hover:bg-card"
          >
            <FaDownload size={14} /> Download Resume
          </a>
        </motion.div>

        {/* Form */}
        <motion.form
          ref={form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={trackSpotlight}
          className="spotlight flex flex-col gap-4 rounded-xl border border-line-strong bg-bg-elevated/80 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FloatingField name="from_name" label="Your Name" />
            <FloatingField name="from_email" label="Your Email" type="email" />
          </div>
          <FloatingField name="subject" label="Subject" />
          <FloatingField name="message" label="Your Message" textarea />

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <AnimatePresence mode="wait">
              {submitStatus !== 'idle' && (
                <motion.p
                  key={submitStatus}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`text-sm ${submitStatus === 'success' ? 'text-emerald-500' : 'text-red-500'}`}
                >
                  {statusMessage}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="sm:ml-auto">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-on-accent shadow-[0_10px_40px_-10px_var(--accent)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <><FaSpinner className="animate-spin" /> Sending...</>
                ) : (
                  <><FaPaperPlane /> Send Message</>
                )}
              </button>
            </div>
          </div>
        </motion.form>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            role="status"
            className="fixed bottom-6 left-1/2 z-[140] flex -translate-x-1/2 items-center gap-2 rounded-md border border-line bg-bg-elevated px-4 py-2.5 text-sm text-fg shadow-xl"
          >
            <FaCheck className="text-emerald-500" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Contact;
