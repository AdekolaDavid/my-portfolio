"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";

type Certification = {
  badge: string;
  title: string;
  certNo?: string;
  date: string;
  issuer: string;
  description: string;
  image: string;
  pdf: string;
  downloadName: string;
  /** Spans the full row above the three-level Teltonika set. */
  featured?: boolean;
};

const certifications: Certification[] = [
  {
    badge: "Diploma",
    title: "Professional Diploma in Information Technology – Honors",
    date: "Aug 2026",
    issuer: "NIIT",
    description:
      "Software Engineering: Full Stack Developer. Two years of study at the NIIT Surulere Center, Nigeria.",
    image: "/certificates/niit-diploma.jpg",
    pdf: "/certificates/niit-diploma.pdf",
    downloadName: "Adekola-David-NIIT-Professional-Diploma.pdf",
    featured: true,
  },
  {
    badge: "Level 1",
    title: "Core Certified",
    certNo: "C693",
    date: "Sept 2026",
    issuer: "Teltonika Telematics",
    description:
      "Fundamentals of telematics hardware — GNSS, GSM, accelerometer, Bluetooth, device pinout, mounting, and memory architecture.",
    image: "/certificates/core-certified.png",
    pdf: "/certificates/core-certified.pdf",
    downloadName: "Adekola-David-Teltonika-Core-Certified.pdf",
  },
  {
    badge: "Level 2",
    title: "Intermediate Certified",
    certNo: "I874",
    date: "Oct 2026",
    issuer: "Teltonika Telematics",
    description:
      "Device communication and data — Codec protocols, data acquisition, SMS configuration, I/O elements, serial interface, 1-wire, OBD, and CAN bus.",
    image: "/certificates/intermediate-certified.png",
    pdf: "/certificates/intermediate-certified.pdf",
    downloadName: "Adekola-David-Teltonika-Intermediate-Certified.pdf",
  },
  {
    badge: "Level 3",
    title: "Advanced Certified",
    certNo: "A872",
    date: "Oct 2026",
    issuer: "Teltonika Telematics",
    description:
      "Advanced configuration and diagnostics — log filters, FotaWeb, feature validation, troubleshooting, terminal log reading, manual CAN, tachograph, and CDP procedures.",
    image: "/certificates/advanced-certified.png",
    pdf: "/certificates/advanced-certified.pdf",
    downloadName: "Adekola-David-Teltonika-Advanced-Certified.pdf",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

function CertModal({
  cert,
  onClose,
}: {
  cert: Certification;
  onClose: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.95 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="relative bg-white dark:bg-[#0a0a0a] border-2 border-black dark:border-white/15 shadow-[8px_8px_0px_#000] dark:shadow-[8px_8px_0px_#2563eb] max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b-2 border-black dark:border-white/15 bg-black/5 dark:bg-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold font-[family-name:var(--font-mono)] tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 border border-blue-500/30 uppercase">
              {cert.badge}
            </span>
            <span className="text-sm font-black text-black dark:text-white font-[family-name:var(--font-space)]">
              {cert.title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-slate-500 hover:text-black dark:hover:text-white transition-colors text-lg font-bold"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Certificate image */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="relative w-full aspect-[210/297] bg-slate-100 dark:bg-slate-900 border border-black/10 dark:border-white/10">
            <Image
              src={cert.image}
              alt={`${cert.title} — ${cert.issuer} certificate`}
              fill
              className="object-contain"
              sizes="(max-width: 512px) 100vw, 512px"
              priority
            />
          </div>
        </div>

        {/* Footer with download */}
        <div className="px-5 py-3 border-t-2 border-black dark:border-white/15 bg-black/5 dark:bg-white/5 flex items-center justify-between">
          <span className="text-xs font-bold font-[family-name:var(--font-mono)] text-slate-500 dark:text-slate-400 tracking-widest uppercase">
            {cert.certNo && `Cert ${cert.certNo} · `}
            {cert.date}
          </span>
          <a
            href={cert.pdf}
            download={cert.downloadName}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold font-[family-name:var(--font-mono)] uppercase tracking-wider bg-blue-600 text-white border-2 border-black dark:border-blue-400 shadow-[3px_3px_0px_#000] dark:shadow-[3px_3px_0px_#2563eb] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#000] dark:hover:shadow-[4px_4px_0px_#2563eb] active:translate-y-0 active:shadow-[2px_2px_0px_#000] transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const handleClose = useCallback(() => setSelectedCert(null), []);

  return (
    <>
      <div className="relative w-full max-w-5xl mx-auto py-24 px-4 md:px-8 font-[family-name:var(--font-space)]">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-6 border-b-2 border-black dark:border-white/30 pb-4 transition-colors">
          <span className="text-blue-600 dark:text-blue-500 font-[family-name:var(--font-mono)] font-black text-xl">
            #
          </span>
          <h2 className="text-2xl md:text-4xl font-black tracking-tighter text-black dark:text-white uppercase transition-colors">
            Certifications
          </h2>
        </div>

        {/* Positioning statement */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-sans max-w-2xl mb-12"
        >
          I hold an Honors diploma in full stack development from NIIT. Beyond writing code, I work hands-on with fleet telematics — configuring tracking devices,
          reading CAN bus data, and managing device fleets at scale. Certified across all three levels
          of the Teltonika Telematics program.
        </motion.p>

        {/* Certification cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.button
              key={cert.pdf}
              custom={index}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              onClick={() => setSelectedCert(cert)}
              className={`${cert.featured ? "md:col-span-3 " : ""}group relative bg-white dark:bg-[#0a0a0a] border-2 border-black dark:border-white/15 shadow-[4px_4px_0px_#000] dark:shadow-[4px_4px_0px_#2563eb] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000] dark:hover:shadow-[6px_6px_0px_#2563eb] flex flex-col text-left cursor-pointer`}
            >
              {/* Subtle cert background on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0">
                <Image
                  src={cert.image}
                  alt=""
                  fill
                  className="object-cover opacity-[0.06] dark:opacity-[0.08]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="relative z-10 flex flex-col flex-1">
                {/* Level badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold font-[family-name:var(--font-mono)] tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 border border-blue-500/30 uppercase">
                    {cert.badge}
                  </span>
                  <span className="text-xs font-[family-name:var(--font-mono)] text-slate-500 dark:text-slate-400 tracking-wider">
                    {cert.certNo}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-black text-black dark:text-white tracking-tight mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 font-[family-name:var(--font-mono)] uppercase tracking-wider mb-4">
                  {cert.issuer}
                </p>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans flex-1">
                  {cert.description}
                </p>

                {/* Date + View hint */}
                <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between">
                  <span className="text-xs font-bold font-[family-name:var(--font-mono)] text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    {cert.date}
                  </span>
                  <span className="text-xs font-bold font-[family-name:var(--font-mono)] text-blue-500 dark:text-blue-400 tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                    View Certificate ↗
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal: rendered on <body> so the sticky nav can't cover its header */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <CertModal key={selectedCert.pdf} cert={selectedCert} onClose={handleClose} />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
