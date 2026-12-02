import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaPython, FaAws, FaExternalLinkAlt, FaTimes, FaDownload } from 'react-icons/fa';
import { Card } from '../ui/Card';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialBasePath: string;
  description: string;
  icon: React.ReactNode;
}

interface ResolvedAsset {
  url: string;
  type: 'pdf' | 'image';
}

const SUPPORTED_EXTENSIONS: Array<{ ext: string; type: 'pdf' | 'image' }> = [
  { ext: '.pdf', type: 'pdf' },
  { ext: '.png', type: 'image' },
  { ext: '.jpg', type: 'image' },
  { ext: '.jpeg', type: 'image' },
  { ext: '.webp', type: 'image' }
];

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [resolvedAsset, setResolvedAsset] = useState<ResolvedAsset | null>(null);
  const [checkingAsset, setCheckingAsset] = useState(false);

  const certificationsData: Certification[] = [
    {
      id: 'aws-l1',
      title: 'Cloud Computing Certification — L1 Cloud Engineer',
      issuer: 'Orion Shift IT Genius, Thanjavur',
      year: '2026',
      credentialBasePath: '/assets/certificates/aws-l1-cloud-engineer',
      description: 'Hands-on training and certification in AWS cloud infrastructure, IAM, VPC networking, EC2, S3, deployment, and monitoring.',
      icon: <FaAws className="text-2xl text-secondary" />
    },
    {
      id: 'python-ek',
      title: 'Python Programming Certification',
      issuer: 'EK Academy',
      year: '2025',
      credentialBasePath: '/assets/certificates/python-programming',
      description: 'Comprehensive certification covering Python programming fundamentals, object-oriented design, data processing, and backend scripting.',
      icon: <FaPython className="text-2xl text-secondary-dark dark:text-secondary-light" />
    }
  ];

  useEffect(() => {
    if (!selectedCert) {
      setResolvedAsset(null);
      return;
    }

    let cancelled = false;
    setCheckingAsset(true);
    setResolvedAsset(null);

    async function findCertificateFile(basePath: string) {
      for (const candidate of SUPPORTED_EXTENSIONS) {
        const url = `${basePath}${candidate.ext}`;
        try {
          const res = await fetch(url, { method: 'HEAD' });
          const contentType = (res.headers.get('content-type') || '').toLowerCase();
          // SPA fallbacks (Vite/Netlify/Render) serve index.html with 200 OK for missing files
          if (res.ok && !contentType.includes('text/html')) {
            if (!cancelled) {
              setResolvedAsset({ url, type: candidate.type });
              setCheckingAsset(false);
            }
            return;
          }
        } catch {
          // Try next extension
        }
      }
      if (!cancelled) {
        setCheckingAsset(false);
      }
    }

    findCertificateFile(selectedCert.credentialBasePath);
    return () => {
      cancelled = true;
    };
  }, [selectedCert]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="certifications" className="relative py-20 sm:py-28 px-4 sm:px-6 md:px-12 select-none bg-accent/[0.015] dark:bg-white/[0.015]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <h2 className="text-[11px] font-mono font-medium tracking-[0.25em] text-secondary uppercase mb-3">
            Qualifications
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-accent dark:text-white tracking-tight">
            Verified <span className="font-display italic font-normal text-secondary-dark dark:text-secondary-light">Certifications</span>
          </h3>
          <div className="section-divider mt-4" />
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <Card className="h-full p-6 md:p-7 flex flex-col justify-between">
                <div className="space-y-5">
                  {/* Top Row: Icon + Issuer Year */}
                  <div className="flex justify-between items-center">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
                      {cert.icon}
                    </div>
                    <span className="font-mono text-xs text-accent/55 dark:text-zinc-400 border border-accent/10 dark:border-zinc-800 px-2.5 py-1 rounded-md">
                      {cert.year}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-accent dark:text-white leading-snug tracking-tight">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-medium text-secondary-dark dark:text-secondary-light">
                      {cert.issuer}
                    </p>
                    <p className="text-xs sm:text-sm text-accent/65 dark:text-zinc-400 leading-relaxed pt-1">
                      {cert.description}
                    </p>
                  </div>
                </div>

                {/* Verify Credentials Button */}
                <div className="mt-7 pt-4 border-t border-accent/[0.06] dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex items-center text-xs font-semibold text-accent dark:text-zinc-200 hover:text-secondary dark:hover:text-secondary-light transition-colors gap-2 cursor-pointer"
                  >
                    <FaCertificate className="text-sm text-secondary" />
                    <span>Verify Credentials</span>
                    <FaExternalLinkAlt className="text-[10px] opacity-70" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl bg-white dark:bg-zinc-900 border border-accent/10 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-accent/[0.08] dark:border-zinc-800">
                <div className="min-w-0">
                  <h4 className="text-sm sm:text-base font-bold text-accent dark:text-white truncate">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-accent/55 dark:text-zinc-400">
                    {selectedCert.issuer} · {selectedCert.year}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {resolvedAsset && (
                    <a
                      href={resolvedAsset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-secondary/10 text-secondary-dark dark:text-secondary-light hover:bg-secondary/20 transition-colors"
                    >
                      <FaDownload className="text-[11px]" />
                      <span>Open File</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="w-8 h-8 rounded-lg border border-accent/10 dark:border-zinc-800 flex items-center justify-center text-accent/60 dark:text-zinc-400 hover:text-accent dark:hover:text-white cursor-pointer"
                    aria-label="Close certificate preview"
                  >
                    <FaTimes className="text-xs" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 overflow-auto flex-1 flex items-center justify-center bg-warm/40 dark:bg-zinc-950/60 min-h-[320px]">
                {checkingAsset ? (
                  <div className="flex flex-col items-center gap-3 py-12">
                    <div className="w-7 h-7 border-2 border-secondary border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs text-accent/55 dark:text-zinc-400">Loading certificate...</p>
                  </div>
                ) : resolvedAsset ? (
                  resolvedAsset.type === 'pdf' ? (
                    <iframe
                      src={resolvedAsset.url}
                      title={selectedCert.title}
                      className="w-full h-[65vh] rounded-lg border border-accent/10 dark:border-zinc-800 bg-white"
                    />
                  ) : (
                    <img
                      src={resolvedAsset.url}
                      alt={selectedCert.title}
                      className="max-h-[68vh] w-auto rounded-lg border border-accent/10 dark:border-zinc-800 object-contain"
                    />
                  )
                ) : (
                  <div className="text-center max-w-md py-10 space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center mx-auto text-secondary">
                      <FaCertificate className="text-xl" />
                    </div>
                    <h5 className="text-sm font-semibold text-accent dark:text-white">
                      Certificate File Not Uploaded Yet
                    </h5>
                    <p className="text-xs text-accent/60 dark:text-zinc-400 leading-relaxed">
                      Place your certificate file in <code className="font-mono text-secondary-dark dark:text-secondary-light">public{selectedCert.credentialBasePath}.pdf</code> (or <code className="font-mono">.png</code> / <code className="font-mono">.jpg</code>) and it will display here automatically.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
