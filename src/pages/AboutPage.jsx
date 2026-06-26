import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const VALUES = [
  {
    icon: "🤝",
    title: "Customer first",
    body: "Every decision starts with one question: does this make shopping easier for the people who trust us?",
  },
  {
    icon: "📦",
    title: "Honest products",
    body: "We only list what we'd buy ourselves. No inflated prices, no fake reviews, no dark patterns.",
  },
  {
    icon: "🌱",
    title: "Built to last",
    body: "Quality over volume. We'd rather carry 500 great products than 5 000 forgettable ones.",
  },
  {
    icon: "🔒",
    title: "Your data, yours",
    body: "We never sell personal data. Checkout is encrypted end-to-end and your wishlist stays private.",
  },
];

const STATS = [
  { value: "12 k+", label: "Happy customers" },
  { value: "500+", label: "Curated products" },
  { value: "98%", label: "On-time delivery" },
  { value: "4.9 ★", label: "Average rating" },
];

const TEAM = [
  { name: "Sokha Lim", role: "Founder & CEO", initial: "S" },
  { name: "Dara Pich", role: "Head of Products", initial: "D" },
  { name: "Mealea Ros", role: "Customer Experience", initial: "M" },
];

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-20">
        <motion.p
          variants={fadeUp} initial="hidden" animate="visible" custom={0}
          className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-3"
        >
          Our story
        </motion.p>

        {/* Split layout — signature element */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Stat wall */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="lg:w-64 flex-shrink-0 grid grid-cols-2 gap-4"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-1"
              >
                <span className="text-2xl font-bold text-gray-900 tabular-nums leading-none">
                  {s.value}
                </span>
                <span className="text-xs text-gray-400 font-medium">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Mission copy */}
          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="flex-1"
          >
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-6">
              We built the store<br />
              <span className="text-indigo-600">we always wanted.</span>
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-4">
              Shopping online should feel good — not like navigating a maze of ads, pushy upsells, and mystery shipping fees. So we started over.
            </p>
            <p className="text-gray-500 leading-relaxed">
              We're a small team based in Phnom Penh. We hand-pick every product, write honest descriptions, and price things fairly. No subscriptions, no surprises at checkout.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="border-t border-gray-200" />

      {/* ── Values ────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
          className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-2"
        >
          What we stand for
        </motion.p>
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
          className="text-2xl font-bold text-gray-900 mb-10"
        >
          The principles behind every decision
        </motion.h2>

        <div className="grid sm:grid-cols-2 gap-4">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.5}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex gap-4"
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">{v.icon}</span>
              <div>
                <p className="font-semibold text-gray-900 mb-1">{v.title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{v.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="border-t border-gray-200" />

      {/* ── Team ──────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={0}
          className="text-xs uppercase tracking-widest text-indigo-600 font-semibold mb-2"
        >
          The people
        </motion.p>
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
          className="text-2xl font-bold text-gray-900 mb-10"
        >
          A small team, a clear purpose
        </motion.h2>

        <div className="flex flex-wrap gap-4">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i * 0.5}
              className="bg-white border border-gray-200 rounded-2xl p-6 flex items-center gap-4 flex-1 min-w-52"
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center flex-shrink-0">
                <span className="text-indigo-600 font-bold text-lg">{member.initial}</span>
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{member.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Divider ───────────────────────────────────────────── */}
      <div className="border-t border-gray-200" />

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 py-20 text-center">
        <motion.h2
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-2xl font-bold text-gray-900 mb-3"
        >
          Ready to shop?
        </motion.h2>
        <motion.p
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={1}
          className="text-gray-500 mb-8 max-w-md mx-auto"
        >
          Browse our curated catalogue — no account required to look around.
        </motion.p>
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={2}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button
            onClick={() => navigate("/shop")}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Browse the shop
          </button>
          <button
            onClick={() => navigate("/contact")}
            className="bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Get in touch
          </button>
        </motion.div>
      </section>

    </div>
  );
}