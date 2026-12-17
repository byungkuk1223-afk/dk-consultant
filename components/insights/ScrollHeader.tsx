"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";

/** Header that turns solid on scroll, for pages rendered on the server. */
export default function ScrollHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <Header scrolled={scrolled} />;
}
