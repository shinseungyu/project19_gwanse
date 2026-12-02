import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, Section, ExtLink, linkStyle, listStyle } from "../components/PolicyPage";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "관세계산기(gwanse.kr) 문의 안내입니다. 세율·면세 한도 오류 제보, 다뤄줬으면 하는 주제 요청, 제휴 문의를 이메일로 받습니다. 개별 통관 상담은 관세청 고객지원센터(125)로 문의하세요.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="문의하기"
      lead={
        <p>
          관세계산기(gwanse.kr)를 이용해 주셔서 감사합니다. 사이트 내용에 관한 문의와 제보는 이메일로 받고 있습니다.
        </p>
      }
    >
      <div
        style={{
          marginTop: 20,
          padding: "20px 22px",
          border: "1px solid #dbeafe",
          background: "#eff6ff",
          borderRadius: 12,
        }}
      >
        <p style={{ fontSize: 13, color: "#1e40af", fontWeight: 700, marginBottom: 4 }}>이메일</p>
        <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontSize: 20, fontWeight: 800, color: "#2563eb" }}>
          {CONTACT_EMAIL}
        </a>
        <p style={{ fontSize: 13, color: "#475569", marginTop: 6 }}>영업일 기준 2~3일 안에 답변하는 것을 목표로 합니다.</p>
      </div>

      <Section title="이런 문의를 받습니다">
        <ul style={listStyle}>
          <li>
            <strong>정보 오류 제보</strong> — 세율, 면세 한도, 통관 절차가 바뀌었거나 틀린 부분을 발견했을 때
          </li>
          <li>
            <strong>주제 요청</strong> — 다뤄줬으면 하는 국가, 쇼핑몰, 품목
          </li>
          <li>
            <strong>계산기 오류</strong> — 결과가 이상하게 나오거나 화면이 깨질 때
          </li>
          <li>
            <strong>제휴·광고 문의</strong>
          </li>
        </ul>
      </Section>

      <Section title="오류를 제보할 때 함께 보내주시면 좋은 것">
        <ul style={listStyle}>
          <li>문제가 있는 페이지 주소</li>
          <li>틀렸다고 본 부분과 그 근거(관세청 공지, 고시, 통관 내역 화면 등)</li>
          <li>계산기 오류라면 입력한 국가·품목·금액과 사용 중인 기기·브라우저</li>
        </ul>
        <p>확인한 오류는 해당 글을 고치고 글의 수정일을 함께 바꿉니다.</p>
      </Section>

      <Section title="답변하기 어려운 문의">
        <p>
          본 사이트는 개인이 운영하는 정보 사이트라 통관 대행이나 관세사 상담을 하지 않습니다. 아래와 같은 문의는 관세청으로
          직접 확인하시는 것이 정확하고 빠릅니다.
        </p>
        <ul style={listStyle}>
          <li>내 물품이 지금 어디서 통관 중인지, 왜 보류됐는지</li>
          <li>특정 물품의 정확한 품목분류(HS 코드)와 세율</li>
          <li>납부할 세액의 확정, 환급 가능 여부</li>
        </ul>
        <p>
          관세청 고객지원센터: 국번 없이 <strong>125</strong> · 통관 진행 조회:{" "}
          <ExtLink href="https://unipass.customs.go.kr/">관세청 유니패스</ExtLink>
        </p>
        <p>
          관세청을 사칭해 세금 납부를 요구하는 문자가 많습니다. 의심스러운 연락을 받았다면 링크를 누르지 말고 125에서 사실
          여부를 먼저 확인하세요.
        </p>
      </Section>

      <Section title="문의 메일의 개인정보">
        <p>
          문의 메일의 이메일 주소와 내용은 답변에만 쓰고, 답변과 기록 확인에 필요한 기간이 지나면 삭제합니다. 자세한 내용은{" "}
          <Link href="/privacy-policy" style={linkStyle}>
            개인정보 처리방침
          </Link>
          을 참고해 주세요. 사이트를 누가 어떻게 운영하는지는{" "}
          <Link href="/about" style={linkStyle}>
            사이트 소개
          </Link>
          에 정리돼 있습니다.
        </p>
      </Section>
    </PolicyPage>
  );
}
