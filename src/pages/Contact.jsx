import { useState } from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const CONTACT_INFO = [
  {
    icon: "📍",
    label: "Address",
    value: "Street 271, Phnom Penh, Cambodia",
  },
  {
    icon: "📧",
    label: "Email",
    value: "hello@myshop.com",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+855 12 345 678",
  },
  {
    icon: "🕐",
    label: "Hours",
    value: "Mon – Sat, 8 am – 6 pm",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    // Replace with your real API call, e.g. axios.post("/api/contact", form)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-5xl mx-auto px-4 pt-16 pb-24">

        {/* Header */}
        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={0}
          className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-3"
        >
          Get in touch
        </motion.p>
        <motion.h1
          variants={fadeUp} initial="hidden" animate="visible" custom={1}
          className="text-4xl font-bold text-gray-900 mb-2"
        >
          We'd love to hear from you.
        </motion.h1>
        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={2}
          className="text-gray-500 mb-12 max-w-lg"
        >
          Questions about an order, a product, or just want to say hi? Drop us a message and we'll get back to you within one business day.
        </motion.p>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Form ──────────────────────────────────────────── */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex-1 bg-white border border-gray-200 rounded-2xl p-8"
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-5">
                  <svg className="w-7 h-7 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Message sent!</h2>
                <p className="text-gray-500 text-sm max-w-xs">
                  Thanks for reaching out, {form.name.split(" ")[0]}. We'll reply to <span className="font-medium text-gray-700">{form.email}</span> within one business day.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-6 text-indigo-600 hover:text-indigo-500 text-sm font-medium transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Name + Email */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                      Name
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Sokha Lim"
                      className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
                        errors.name ? "border-rose-300 bg-rose-50" : "border-gray-200 bg-white"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
                  </div>

                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="sokha@email.com"
                      className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${
                        errors.email ? "border-rose-300 bg-rose-50" : "border-gray-200 bg-white"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Subject <span className="normal-case text-gray-300 font-normal">(optional)</span>
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Question about my order"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us what's on your mind…"
                    className={`w-full border rounded-xl px-4 py-3 text-sm text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none ${
                      errors.message ? "border-rose-300 bg-rose-50" : "border-gray-200 bg-white"
                    }`}
                  />
                  {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : "Send message"}
                </button>
              </div>
            )}
          </motion.div>

          {/* ── Contact info ──────────────────────────────────── */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
            className="lg:w-72 flex-shrink-0 space-y-3"
          >
            {CONTACT_INFO.map((item) => (
              <div
                key={item.label}
                className="bg-white border border-gray-200 rounded-2xl px-5 py-4 flex items-start gap-4"
              >
                <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-900 font-medium">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="bg-white border border-gray-200 rounded-2xl px-5 py-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">
                Follow us
              </p>
              <div className="flex gap-2">
                {[
                  { label: "Facebook", href: "#", icon: "f" },
                  { label: "Instagram", href: "#", icon: "in" },
                  { label: "TikTok", href: "#", icon: "tt" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-gray-50 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 text-gray-400 text-xs font-bold flex items-center justify-center transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}