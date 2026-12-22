// import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Opportunity from "./components/Opportunity";
import Credibility from "./components/Credibility";
import Partners from "./components/Partners";
import Team from "./components/Team";
import { CurvedSocialWall } from "./components/CurvedSocialWall";
import SocialLinks from "./components/SocialLinks";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <main style={{ overflowX: "clip" }}>
        <Hero />
        <Problem />
        <Opportunity />
        <Credibility />
        <Partners />
        <Team />

        {/* ── Social section header ── */}
        <section style={{ background: "#08090A", textAlign: "center", overflow: "hidden" }}>
          {/* Heading with gradient applied directly to the text */}
          <div style={{ padding: "40px 0" }}>
            <h2 style={{
              fontFamily: "var(--font-satoshi, sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(45px, 11.25vw, 200px)",
              lineHeight: 1,
              margin: 0,
              background: `linear-gradient(to bottom,
                #202224 0%,
                #1C1E20 15%,
                #191B1D 30%,
                #151617 47%,
                #111213 63%,
                #0D0E0F 76%,
                #0B0C0D 83%,
                #0A0A0C 89%,
                #09090B 94%,
                #08090A 100%
              )`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Keep Up with Us
            </h2>
          </div>

          <div style={{ paddingBottom: "56px" }}>
            <SocialLinks />
          </div>
        </section>

        <CurvedSocialWall />
      </main>

      {/* Unified footer area — Contact + Footer share one video background */}
      <div className="relative overflow-hidden">
        {/* Cloudflare Stream background video */}
        <div aria-hidden className="absolute inset-0 pointer-events-none z-0">
          <iframe
            src="https://customer-of2nb3jy5izqzj10.cloudflarestream.com/1edd1faa1324f262757951ca58b550ac/iframe?muted=true&loop=true&autoplay=true&poster=https%3A%2F%2Fcustomer-of2nb3jy5izqzj10.cloudflarestream.com%2F1edd1faa1324f262757951ca58b550ac%2Fthumbnails%2Fthumbnail.jpg%3Ftime%3D%26height%3D600&controls=false"
            loading="lazy"
            style={{
              border: "none",
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "100vw",
              height: "56.25vw",
              minHeight: "100%",
              minWidth: "177.78vh",
              transform: "translate(-50%, -50%)",
              filter: "grayscale(1)",
            }}
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          />
          {/* Overlay: dark enough for legibility, lets video breathe */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(8,9,10,0.78) 0%, rgba(8,9,10,0.68) 50%, rgba(8,9,10,0.82) 100%)",
            }}
          />
        </div>

        {/* Top fade — blends seamlessly with the section above */}
        <div
          aria-hidden
          className="absolute top-0 left-0 right-0 pointer-events-none z-20"
          style={{
            height: "180px",
            background:
              "linear-gradient(to bottom, #08090A 0%, rgba(8,9,10,0.85) 40%, rgba(8,9,10,0.4) 70%, transparent 100%)",
          }}
        />

        {/* Sections sit above video */}
        <div className="relative z-30">
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  );
}
