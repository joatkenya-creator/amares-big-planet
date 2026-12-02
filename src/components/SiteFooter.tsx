import { Link } from "@tanstack/react-router";
import amaresLogo from "@/assets/amares-logo.webp";
import amaresTitle from "@/assets/amares-title.webp";
import { AmbassadorCodeBox } from "@/components/AmbassadorCodeBox";
import { SdvosbLogo } from "@/components/SdvosbBadge";
import { resetConsent } from "@/lib/referral";

/** Site footer, shared by the homepage and the partner page. */
export function SiteFooter() {
  return (
    <footer className="bg-[var(--primary)] text-[var(--primary-foreground)] pt-12 pb-6 border-t-4 border-[var(--sunshine)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={amaresLogo}
                alt="Amare character"
                className="w-[52px] h-[52px] rounded-full object-cover border-2 border-white"
              />
              <img src={amaresTitle} alt="Amare's Big Planet" className="h-12 w-auto" />
            </div>
            <p className="mt-1.5 ml-1 text-[13px] italic" style={{ color: "rgba(255,255,255,0.9)" }}>
              Fun for every kid!
            </p>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm font-medium">
            <a href="https://www.youtube.com/@amaresbigplanet/about" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--sunshine)] transition-colors">About</a>
            <Link to="/articles" className="hover:text-[var(--sunshine)] transition-colors">Learning Hub</Link>
            <a href="https://amares-big-planet.myshopify.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--sunshine)] transition-colors">Shop</a>
            <a href="mailto:partnership@amaresbigplanet.com" className="hover:text-[var(--sunshine)] transition-colors">Contact</a>
            <Link to="/privacy" className="hover:text-[var(--sunshine)] transition-colors">Privacy</Link>
            <Link to="/affiliate" className="hover:text-[var(--sunshine)] transition-colors">Become a Partner</Link>
            <a href="https://www.youtube.com/@amaresbigplanet?sub_confirmation=1" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--sunshine)] transition-colors">Subscribe</a>
          </nav>
        </div>
        <div className="mt-6 flex justify-center sm:justify-end">
          <AmbassadorCodeBox />
        </div>
        <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
          <a href="https://www.youtube.com/@amaresbigplanet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF0000] text-white text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-all">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            YouTube
          </a>
          <a href="https://www.instagram.com/_amaresbigplanet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full text-white text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg, #833AB4, #E1306C, #F77737)" }}>
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
            Instagram
          </a>
          <a href="https://www.tiktok.com/@amaresbigplanet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#010101] text-white text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-all">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            TikTok
          </a>
          <a href="https://www.roblox.com/share?code=c2c98ee6659b1c48aaffb9f3efb3fe87&type=ExperienceDetails&stamp=1778764599349" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0066FF] text-white text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-all">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M5.164 0L0 18.627 18.836 24 24 5.373 5.164 0zM10.291 15.073l-1.364-4.782 4.782 1.364-3.418 3.418z"/></svg>
            Roblox
          </a>
        </div>
        <section
          aria-labelledby="footer-credentials-heading"
          className="mt-8 flex flex-col items-center gap-3"
        >
          <h2
            id="footer-credentials-heading"
            className="font-body text-xs font-bold uppercase tracking-widest"
            style={{ color: "rgba(255,255,255,0.9)" }}
          >
            Certifications &amp; Credentials
          </h2>
          <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl bg-white px-5 py-4 text-center shadow-soft sm:flex-row sm:text-left">
            <SdvosbLogo loading="lazy" className="h-24 w-auto shrink-0 sm:h-28" />
            <div>
              <p className="font-display text-lg font-bold leading-tight text-[#2a2a6e]">
                Service-Disabled Veteran-Owned Small Business
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-[#e02020]">
                SDVOSB
              </p>
            </div>
          </div>
        </section>
        <div className="mt-8 border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
          <p className="text-center text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>
            © 2026 Amaré Big Planet. All rights reserved.{" "}
            <button type="button" onClick={resetConsent} className="underline hover:text-[var(--sunshine)]">
              Cookie settings
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
