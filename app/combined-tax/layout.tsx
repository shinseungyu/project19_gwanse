import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "해외직구 필수 계산기 — 합산과세 체크·단위변환·배송비 한번에",
  description:
    "합배송하거나 같은 판매자에게서 같은 날 여러 건을 사면 합산과세 대상이 됩니다. 2022년 11월 바뀐 합산 기준으로 면세 한도 초과 여부를 미리 확인하세요. 단위 변환·배송비 계산도 함께 제공합니다.",
  alternates: { canonical: "/combined-tax" },
  keywords: ["합산과세 계산기", "합산과세 피하는 법", "직구 합산과세", "해외직구 세금 폭탄", "합배송 면세 한도", "합산과세 기준"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
