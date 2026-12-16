import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "페이지를 찾을 수 없습니다 | 디케이컨설턴츠(DKC)" };

// Unknown addresses under /ko: 404 in Korean (app/ko/not-found.tsx).
export default function Page() {
  notFound();
}
