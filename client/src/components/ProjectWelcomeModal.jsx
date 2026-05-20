import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const features = [
  "Smart Grocery Shopping",
  "Seller Dashboard & Product Management",
  "Razorpay Payment Integration",
  "JWT Authentication & Protected Routes",
  "Cloudinary Image Upload",
  "Cart, Orders & Checkout Flow",
  "Fully Responsive Design",
  "Fast & Modern UI Experience",
];

const techStack = ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Razorpay", "Cloudinary", "Tailwind CSS"];

const ProjectWelcomeModal = ({ isOpen, onClose, onOpenSellerDemo, onViewFeatures, onOpenInfo }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSellerDemo = () => {
    onClose();
    onOpenSellerDemo?.();
    navigate("/seller");
  };

  const handleViewFeatures = () => {
    onClose();
    onViewFeatures?.();

    const scrollToFeatures = () => {
      document.getElementById("features")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(scrollToFeatures, 180);
      return;
    }

    window.setTimeout(scrollToFeatures, 80);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto px-3 py-3 sm:items-center sm:px-4 sm:py-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-md" onClick={onClose} />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="prego-welcome-title"
              className="relative flex w-full max-w-5xl max-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[28px] border border-white/20 bg-white/80 text-slate-900 shadow-[0_30px_120px_rgba(15,23,42,0.35)] backdrop-blur-2xl sm:rounded-[32px] sm:max-h-[calc(100dvh-2rem)]"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/15 via-white/40 to-lime-300/10" />
              <div className="absolute -top-24 right-[-60px] h-56 w-56 rounded-full bg-emerald-400/25 blur-3xl" />
              <div className="absolute -bottom-24 left-[-40px] h-56 w-56 rounded-full bg-lime-300/20 blur-3xl" />

              <div className="relative flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto overscroll-contain">
                  <div className="grid gap-0 lg:grid-cols-[1.25fr_0.95fr]">
                    <div className="p-5 sm:p-6 md:p-8 lg:p-10 xl:p-12">
                      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700 sm:px-4 sm:text-xs sm:tracking-[0.2em]">
                        Resume Project • Full Stack MERN
                      </div>

                      <div className="flex items-start justify-between gap-3 sm:gap-4">
                        <div>
                          <h2 id="prego-welcome-title" className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl md:text-4xl lg:text-5xl">
                            🚀 Welcome to Prego
                          </h2>
                          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                            A Full-Stack Grocery E-Commerce Platform built with MERN Stack
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={onClose}
                          className="shrink-0 rounded-full border border-slate-200 bg-white/70 p-2 text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
                          aria-label="Close project info modal"
                        >
                          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </div>

                      <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                        Explore a production-style grocery platform featuring secure authentication, seller management, payment integration, and real-world shopping workflows.
                      </p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                        {features.map((feature) => (
                          <motion.div
                            key={feature}
                            whileHover={{ y: -3, scale: 1.01 }}
                            className="group rounded-2xl border border-white/70 bg-white/75 p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition"
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-lime-400 text-white shadow-lg shadow-emerald-500/20 sm:h-10 sm:w-10">
                                ✓
                              </div>
                              <p className="text-sm font-medium leading-6 text-slate-800 transition group-hover:text-slate-950">
                                {feature}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-6 sm:mt-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Tech Stack</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-emerald-500/15 bg-emerald-500/8 px-3 py-1.5 text-[11px] font-medium text-emerald-800 shadow-sm sm:text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                        <motion.button
                          type="button"
                          onClick={onClose}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:shadow-xl hover:shadow-emerald-500/30"
                        >
                          Explore Website
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={handleSellerDemo}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
                        >
                          Try Seller Demo
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={handleViewFeatures}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-500/15"
                        >
                          View Features
                        </motion.button>
                      </div>
                    </div>

                    <div className="relative border-t border-white/50 bg-gradient-to-b from-emerald-950 via-emerald-900 to-slate-950 p-5 text-white lg:border-l lg:border-t-0 lg:p-8">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(74,222,128,0.22),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(163,230,53,0.18),transparent_40%)]" />
                      <div className="relative flex h-full flex-col justify-between gap-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200/80">Why this project stands out</p>
                          <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl lg:text-3xl">
                            Built for real-world grocery commerce.
                          </h3>
                          <p className="mt-4 text-sm leading-7 text-emerald-50/80">
                            Designed to demonstrate product discovery, seller workflows, secure payments, responsive UI, and end-to-end order handling in one polished experience.
                          </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
                          {[
                            ["Secure Login", "JWT protected seller and user flows"],
                            ["Payment Ready", "Razorpay checkout integration"],
                            ["Image Pipeline", "Cloudinary product uploads"],
                            ["Responsive UX", "Mobile-first modern layout"],
                          ].map(([title, detail]) => (
                            <div key={title} className="rounded-2xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                              <p className="text-sm font-semibold text-white">{title}</p>
                              <p className="mt-2 text-xs leading-6 text-emerald-50/75">{detail}</p>
                            </div>
                          ))}
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                          <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-lime-300 text-slate-950 font-black shadow-lg shadow-emerald-500/20">
                              P
                            </div>
                            <div>
                              <p className="text-sm font-semibold">Prego Grocery</p>
                              <p className="text-xs text-emerald-50/70">Portfolio-ready MERN showcase</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onOpenInfo}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="fixed bottom-20 right-4 z-[60] inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/90 p-2.5 text-sm font-semibold text-slate-800 shadow-[0_18px_50px_rgba(15,23,42,0.18)] backdrop-blur-xl transition hover:border-emerald-500/30 hover:bg-white sm:bottom-5 sm:right-5 sm:gap-2 sm:px-4 sm:py-3"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-lime-400 text-white shadow-md shadow-emerald-500/20">
          i
        </span>
        <span className="hidden sm:inline">Project Info</span>
      </motion.button>
    </>
  );
};

export default ProjectWelcomeModal;