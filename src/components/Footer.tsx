import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Instagram, Facebook, Check, User } from "lucide-react";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-navy-950 text-white pt-24 pb-12 px-6 md:px-12 border-t border-navy-800 relative z-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-serif mb-6">
            <a
              href="#"
              className="block hover:opacity-80 transition-opacity mb-2"
            >
              <img
                src="/vetpestlawn-logo.svg"
                alt="VetPestLawn"
                className="h-10 md:h-12 w-auto"
              />
            </a>
            VetPestLawn
          </h2>
          <p className="max-w-md text-neutral-300">
            Professional pest control and lawn care services for Central Texas
            homeowners. Veteran-owned & operated. Monthly plans starting at
            $45/month.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-neutral-300">
            Contact
          </h3>
          <ul className="space-y-4">
            <CopyableItem icon={User} value="Dave Rios" />
            <CopyableItem icon={Phone} value="(210) 902-4580" />
            <CopyableItem icon={Mail} value="david@vetpestlawn.com" />
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-neutral-300">
            Service Areas
          </h3>
          <ul className="space-y-2 text-slate-300">
            <li>New Braunfels</li>
            <li>Canyon Lake</li>
            <li>Seguin</li>
            <li>San Marcos</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-navy-800 text-sm text-navy-700">
        <p>
          &copy; {new Date().getFullYear()} VetPestLawn. All rights reserved.
        </p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="#"
            className="hover:text-usa-red transition-colors"
          >
            <Instagram size={20} />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="#"
            className="hover:text-usa-red transition-colors"
          >
            <Facebook size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function CopyableItem({ icon: Icon, value }: { icon: any; value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <li className="relative w-fit flex items-center">
      <button
        onClick={handleCopy}
        className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors font-sans group"
      >
        <Icon size={20} className="shrink-0" />
        <span>{value}</span>
      </button>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute left-full ml-4 flex items-center gap-1.5 bg-usa-red/10 text-usa-red px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest border border-usa-red/20 whitespace-nowrap pointer-events-none"
          >
            <Check size={12} /> Copied
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
