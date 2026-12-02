import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/**
 * 소개·문의·정책 페이지 공통 틀.
 * 페이지마다 인라인 스타일을 복사하던 것을 한 곳으로 모았다.
 */

export const linkStyle: CSSProperties = { color: "#2563eb", textDecoration: "underline", textUnderlineOffset: 2 };
export const listStyle: CSSProperties = { marginLeft: 18, listStyleType: "disc", display: "grid", gap: 6 };

export function PolicyPage({ title, updated, lead, children }: { title: string; updated?: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 20px 80px", fontFamily: "inherit" }}>
      <Link href="/" style={{ fontSize: 13, color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>
        ← 홈으로
      </Link>
      <h1 style={{ fontSize: 24, fontWeight: 800, margin: "20px 0 8px" }}>{title}</h1>
      {updated && <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>최종 업데이트: {updated}</p>}
      {lead && <div style={{ fontSize: 15, color: "#374151", lineHeight: 1.85, marginBottom: 8 }}>{lead}</div>}
      <div style={{ fontSize: 14, color: "#374151", lineHeight: 1.85 }}>{children}</div>
    </div>
  );
}

export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} style={{ marginTop: 32, scrollMarginTop: 80 }}>
      <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, paddingBottom: 6, borderBottom: "1px solid #e5e7eb" }}>
        {title}
      </h2>
      <div style={{ display: "grid", gap: 10 }}>{children}</div>
    </section>
  );
}

export function ExtLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  );
}
