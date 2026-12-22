"use client";

const instagramIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const socials = [
  {
    label: "@aisound.music",
    href: "https://www.instagram.com/aisound.music/",
    icon: instagramIcon,
  },
  {
    label: "@auclair.music",
    href: "https://www.instagram.com/auclair.music/",
    icon: instagramIcon,
  },
  {
    label: "@auclair.music",
    href: "https://www.tiktok.com/@auclair.music",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z" />
      </svg>
    ),
  },
  {
    label: "@AiSoundMusic",
    href: "https://www.youtube.com/@AiSoundMusic",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function SocialLinks() {
  return (
    <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-center">
      {socials.map((social, i) => (
        <div key={social.href} className="flex items-center justify-center sm:justify-start">
          {i > 0 && (
            <span className="hidden sm:block w-px h-6 bg-white/10 shrink-0" />
          )}
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 py-4 sm:px-10 sm:py-3 text-gold sm:text-white/60 text-sm sm:text-lg font-medium transition-all duration-200 ease-out hover:text-gold active:text-gold/70 active:scale-95 focus-visible:outline-none focus-visible:text-gold focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:rounded-lg"
            style={{ fontFamily: "var(--font-satoshi, sans-serif)" }}
          >
            <span className="transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95">
              {social.icon}
            </span>
            {social.label}
          </a>
        </div>
      ))}
    </div>
  );
}
