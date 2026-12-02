"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import styles from "../page.module.css";

const FAQS = [
  {
    q: "달러가 아닌 엔화나 위안화로 결제하면 어떻게 계산하나요?",
    a: "세관은 시장 환율이 아니라 관세청이 매주 정하는 '과세환율'로 금액을 원화로 바꿉니다. 그래서 실시간 환율로 계산한 결과와 약간 차이가 날 수 있습니다. 본 계산기에서 출발 국가를 일본이나 중국으로 선택하시면 현지 통화로 편리하게 입력하면서 예상되는 달러 환산액을 미리 확인할 수 있습니다.",
  },
  {
    q: "배대지(배송대행지) 요금도 세금 부과 기준(과세가격)에 포함되나요?",
    a: "아닙니다. 면세 한도($150 또는 $200)를 계산할 때나 세금을 책정할 때, 배대지에 지불하는 국제 배송비는 포함되지 않습니다. 오직 해외 쇼핑몰에 지불한 총 금액(물건값 + 현지 배송비 + 현지 세금)이 기준이 됩니다.",
  },
  {
    q: "향수를 직구할 때 세금은 어떻게 되나요?",
    a: "해외직구 향수도 다른 물품처럼 물품가격이 면세 한도(150달러, 미국발 목록통관 물품 200달러) 안이면 면세될 수 있습니다. 다만 용량이 크거나 여러 병이면 자가사용으로 보기 어려워 통관 기준이 달라질 수 있으니, 고가·대용량 향수는 관세청 고객지원센터(125)에 먼저 확인하세요. 여행 중 산 향수를 직접 들고 올 때는 800달러 한도와 별도로 100ml까지 면세됩니다.",
  },
  {
    q: "세금을 피하려고 박스를 두 개로 나눠서(분할 배송) 보내면 괜찮을까요?",
    a: "절대 추천하지 않습니다. 세관에서는 같은 목적지, 같은 수취인으로 여러 박스가 며칠 간격으로 들어와도 이를 동일한 주문으로 간주해 합산과세 처분을 내릴 확률이 매우 높습니다. 세금 납부는 물론 통관 지연까지 발생할 수 있으니, 한 번에 정상적으로 결제하는 것이 가장 안전하고 빠릅니다.",
  },
  {
    q: "해외직구 면세 한도는 얼마인가요?",
    a: `미국에서 출발한 물건은 USD $200 이하면 면세입니다. 일본·중국·유럽 등 기타 국가는 USD $150 이하가 면세 기준입니다. 단, 면세 한도는 물건 가격 + 배송비를 합산한 금액 기준이며, 일본·중국은 현지 통화를 USD로 환산해서 비교합니다.\n\n예를 들어 일본에서 ¥20,000(약 $135)짜리 물건을 배송비 ¥1,500(약 $10)과 함께 구매하면 USD 환산 $145로 면세 대상이지만, 배송비가 올라가면 $150을 넘어 과세될 수 있습니다.`,
  },
  {
    q: "합산과세란 무엇이고, 어떻게 피하나요?",
    a: `합산과세는 면세 한도 이하로 나눠 들여온 물건의 가격을 합쳐 면세 여부를 판단하는 것입니다. 지금은 ① 하나의 운송장으로 들어온 물품을 나눠 통관하거나 ② 같은 해외 판매자에게서 같은 날 산 물품을 나눠 반입할 때 합산합니다. 2022년 11월에 '같은 날 입항' 기준은 없어져, 판매자와 구매일이 다른 물건은 같은 날 도착해도 각각 판단합니다.\n\n대비하는 방법:\n① 배대지 합배송 전에 합계가 한도를 넘는지 확인\n② 같은 판매자 물건은 나눠 보내도 합산된다는 점을 기억\n③ 주문 내역·결제 영수증 보관\n\n가족 이름으로 나눠 받는 것은 부당 분할 반입으로 추징될 수 있으니 피하세요.`,
  },
  {
    q: "일본 직구 관세는 어떻게 계산되나요?",
    a: `일본 직구는 엔화(JPY) 가격을 당일 USD 환율로 환산해 $150 초과 여부를 판단합니다.\n\n$150을 초과하면:\n· 관세 = 상품 원화 환산 금액 × 품목별 관세율\n  (의류 13%, 화장품 6.5%, 전자제품 0%, 기타 8%)\n· 부가세 = (원화 환산 금액 + 관세) × 10%\n· 총 세금 = 관세 + 부가세\n\n위쪽 관세 계산기에 엔화 금액을 입력하면 자동으로 계산됩니다.`,
  },
  {
    q: "영양제·비타민을 많이 사면 안 되나요?",
    a: `영양제·건강보조제는 6병(개) 이하면 목록통관(간편 통관)으로 빠르게 수령할 수 있습니다. 7병 이상부터는 일반통관 대상이 되어 세관 신고 서류 제출이 필요하고 통관이 지연될 수 있습니다.\n\n또한 의약품(처방약 등)은 6개월 복용분 이내만 반입이 허용됩니다. 초과분은 반송 처리될 수 있으니 수량에 주의하세요.`,
  },
  {
    q: "면세점 쇼핑도 입국 시 관세를 내야 하나요?",
    a: `면세점에서 구매한 물건은 입국 시 면세 한도 USD $800을 초과하면 관세가 부과됩니다. 해외직구 면세 한도($150~$200)와는 별개 기준입니다.\n\n800달러와 별도로 술은 전체 2L 이하·400달러 이하, 담배는 200개비, 향수는 100ml까지 면세됩니다(만 19세 미만은 술·담배 면세 없음). 800달러를 넘으면 자진신고하는 것이 유리합니다. 자진신고하면 관세의 30%를 경감받고, 신고하지 않다가 적발되면 세액의 40%가 가산세로 붙습니다.`,
  },
  {
    q: "판매자가 낮은 금액으로 송장을 발행해줬는데, 괜찮나요?",
    a: `안전하지 않습니다. 한국 세관은 실제 거래 금액과 다른 허위 송장에 대해 적발 시 실제 금액 기준으로 세금을 추징하고 과태료를 부과할 수 있습니다. 또한 해당 판매자와의 거래 자체가 문제가 될 수 있습니다.\n\n정직하게 실제 구매 금액을 기재하는 것이 안전하며, 면세 한도 이내라면 굳이 허위 기재할 필요가 없습니다.`,
  },
  {
    q: "전자제품(스마트폰, 노트북)은 관세가 없나요?",
    a: `스마트폰·노트북·태블릿 등 주요 전자제품은 관세율이 0%입니다. 단, 면세 한도($150 또는 $200)를 초과하면 관세(0%) + 부가세(10%)가 부과됩니다.\n\n즉, 관세는 없지만 부가세 10%는 납부해야 합니다. 예를 들어 $300짜리 노트북을 미국에서 구매하면 관세 $0 + 부가세 $30(원화 환산) 정도가 됩니다.`,
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function QnaPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <header className={styles.header}>
          <span className={styles.headerBadge}>자주 묻는 질문</span>
          <h1 className={styles.title}>해외직구 관세 FAQ</h1>
          <p className={styles.subtitle}>관세 계산부터 합산과세, 일본 직구, 면세점까지 자주 묻는 질문을 모았습니다.</p>
        </header>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                background: "white",
                border: `1.5px solid ${open === i ? "var(--primary)" : "var(--border-color)"}`,
                borderRadius: 12,
                overflow: "hidden",
                transition: "border-color 0.15s",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%", display: "flex", justifyContent: "space-between",
                  alignItems: "center", padding: "18px 20px", background: "none",
                  border: "none", cursor: "pointer", textAlign: "left", gap: 12,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 15, color: open === i ? "var(--primary)" : "var(--text-primary)", lineHeight: 1.5 }}>
                  Q. {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  style={{
                    flexShrink: 0,
                    color: "var(--text-muted)",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}
                />
              </button>
              {open === i && (
                <div
                  style={{
                    padding: "14px 20px 18px",
                    fontSize: 14,
                    color: "var(--text-secondary)",
                    lineHeight: 1.8,
                    whiteSpace: "pre-line",
                    borderTop: "1px solid var(--border-color)",
                    display: "flex",
                    gap: 10,
                  }}
                >
                  <span style={{ fontWeight: 800, color: "var(--primary)", flexShrink: 0 }}>A.</span>
                  <span>{faq.a}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32, textAlign: "center" }}>
          <Link
            href="/"
            style={{
              display: "inline-block", padding: "12px 28px",
              background: "var(--primary)", color: "white",
              borderRadius: 10, fontWeight: 700, textDecoration: "none", fontSize: 15,
            }}
          >
            관세 계산기 바로가기 →
          </Link>
        </div>
      </div>
    </div>
  );
}
