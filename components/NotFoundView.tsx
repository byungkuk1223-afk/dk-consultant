"use client";
// 404 page body, in the language of the surrounding layout.
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { IMG } from "@/data/images";
import { useI18n } from "@/lib/i18n";

const F = "'Lato', 'Noto Sans KR', sans-serif";
const LINKS = [["Services", "/services"], ["Projects", "/projects"], ["Who We Are", "/about"], ["Contact", "/contact"]];

export default function NotFoundView() {
  const { lang, lnk, tr } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Header scrolled={scrolled} />
      <main>
        <PageHero title="Page not found" subtitle="The page may have moved, or the address may be incorrect." bg={IMG.contact} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px 96px", fontFamily: F }}>
          <p style={{ fontSize: 16, lineHeight: "28px", color: "#3d4752", maxWidth: 720, marginBottom: 28 }}>
            {tr("Our website has been renewed, and some pages of the previous site are no longer available. You can start again from the home page or go directly to one of the pages below.")}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", marginBottom: 32 }}>
            <a href={lnk("/")} style={{ display: "inline-block", background: "#0b2545", color: "#fff", padding: "14px 30px", fontSize: 15, fontWeight: 700 }}>{tr("Go to Home")}</a>
            {lang === "en" && <Link href="/ko" lang="ko" style={{ display: "inline-block", border: "1px solid #0b2545", color: "#0b2545", padding: "13px 29px", fontSize: 15 }}>한국어 홈페이지</Link>}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 28px" }}>
            {LINKS.map(([label, href]) => <a key={href} href={lnk(href)} style={{ color: "#416ab3", fontSize: 15 }}>{tr(label)}</a>)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
