import { motion } from "framer-motion";

const cards = [
  {
    title: "Smart Grocery Shopping",
    description: "Browse products fast, compare items, and build a cart for everyday grocery needs.",
  },
  {
    title: "Seller Dashboard",
    description: "Manage products, orders, and inventory from a dedicated seller workspace.",
  },
  {
    title: "Secure Payments",
    description: "Complete checkout with a Razorpay flow designed for real purchasing scenarios.",
  },
  {
    title: "Production-Style UX",
    description: "Responsive layouts, protected routes, and smooth interactions across devices.",
  },
];

const ProjectFeatures = () => {
  return (
    <section id="features" className="scroll-mt-24 mt-16 rounded-[28px] border border-emerald-500/10 bg-gradient-to-br from-emerald-50 via-white to-lime-50 p-6 sm:p-8 lg:p-10 shadow-[0_25px_80px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">Project Features</p>
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-950">Everything recruiters want to see in one place</h2>
        </div>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Prego combines grocery browsing, seller operations, checkout, and secure authentication into a polished MERN showcase.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur-sm"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-lime-400 text-white font-semibold shadow-lg shadow-emerald-500/20">
              0{index + 1}
            </div>
            <h3 className="text-base font-semibold text-slate-950">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default ProjectFeatures;