import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, Section, ExtLink, linkStyle, listStyle } from "../components/PolicyPage";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "사이트 소개",
  description:
    "관세계산기(gwanse.kr)는 해외직구 관세·부가세를 미리 가늠하고 통관 규칙을 정리하는 개인 운영 정보 사이트입니다. 다루는 범위, 계산 방식과 한계, 정보 출처와 수정 원칙을 밝힙니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PolicyPage
      title="사이트 소개"
      lead={
        <p>
          관세계산기(gwanse.kr)는 해외직구를 하기 전에 &ldquo;이 금액이면 세금이 붙는지, 붙으면 얼마인지&rdquo;를 미리 가늠할 수
          있도록 만든 개인 운영 정보 사이트입니다. 관세청·세관과는 관계가 없으며, 통관이나 납부를 대행하지 않습니다.
        </p>
      }
    >
      <Section title="무엇을 다루나요">
        <ul style={listStyle}>
          <li>
            <strong>관세 계산기</strong> — 출발 국가, 품목, 가격을 넣으면 면세 여부와 관세·부가세 추정액을 보여줍니다.
          </li>
          <li>
            <strong>합산과세 계산기</strong> — 여러 건을 함께 들여올 때 면세 한도를 넘는지 확인합니다.
          </li>
          <li>
            <strong>통관 정보 글</strong> — 면세 한도, 목록통관과 일반통관, 합산과세, 영양제·전자제품 같은 품목별 주의점,
            개인통관고유부호, 반품 시 환급 등 직구할 때 자주 헷갈리는 내용을 정리합니다.
          </li>
        </ul>
      </Section>

      <Section title="계산기는 이렇게 계산합니다">
        <ol style={{ ...listStyle, listStyleType: "decimal" }}>
          <li>입력한 금액을 실시간 환율로 달러와 원화로 바꿉니다.</li>
          <li>
            면세 한도(일반적으로 미화 150달러, 미국에서 오는 목록통관 물품은 200달러)와 비교합니다. 면세 판단은 물건값에 현지
            세금과 현지 배송비를 더한 물품가격으로 합니다.
          </li>
          <li>한도를 넘으면 품목별 대표 세율로 관세를 계산합니다.</li>
          <li>부가세는 (과세가격 + 관세)의 10%로 계산합니다.</li>
        </ol>
        <p>계산 결과는 추정치입니다. 실제 세액과 다를 수 있는 이유는 다음과 같습니다.</p>
        <ul style={listStyle}>
          <li>세관은 실시간 시장 환율이 아니라 관세청이 정한 과세환율을 적용합니다.</li>
          <li>
            면세 한도를 넘으면 국제 운송비와 보험료까지 포함한 금액에 세금이 붙습니다. 국제 배송비를 입력하지 않으면 세액이
            실제보다 적게 나옵니다.
          </li>
          <li>품목 세율은 대표값입니다. 실제 세율은 품목분류(HS 코드)와 FTA 적용 여부에 따라 달라집니다.</li>
        </ul>
        <p>
          정확한 금액은 관세청{" "}
          <ExtLink href="https://www.customs.go.kr/kcs/ad/tax/BuyTaxCalculation.do?mi=2853">해외직구물품 예상세액 조회</ExtLink>
          에서 함께 확인해 보시기 바랍니다.
        </p>
      </Section>

      <Section title="정보는 어디서 가져오나요">
        <p>
          글과 계산 기준은 관세청 누리집과 보도자료, 관세법령, 식품의약품안전처 안내 같은 공개 자료를 바탕으로 정리합니다.
          블로그나 커뮤니티에서만 도는 이야기는 공식 자료로 확인되지 않으면 단정해서 쓰지 않습니다.
        </p>
      </Section>

      <Section title="제도가 바뀌면">
        <p>
          면세 한도, 개인통관고유부호 유효기간처럼 제도가 바뀌면 관련 글과 계산 기준을 함께 고치고, 글에 표시된 수정일도
          바꿉니다. 틀린 내용을 발견하셨다면{" "}
          <Link href="/contact" style={linkStyle}>
            문의하기
          </Link>
          로 알려 주세요.
        </p>
      </Section>

      <Section title="운영과 광고">
        <p>
          본 사이트는 개인이 운영하며 회원가입 없이 무료로 이용할 수 있습니다. 운영 비용은 Google AdSense 광고로 충당합니다.
          광고는 글의 내용이나 계산 결과에 영향을 주지 않으며, 특정 쇼핑몰이나 배송대행지를 대가를 받고 추천하지 않습니다.
        </p>
        <ul style={listStyle}>
          <li>
            <strong>운영:</strong> 관세계산기 운영자(개인)
          </li>
          <li>
            <strong>문의:</strong>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
              {CONTACT_EMAIL}
            </a>
          </li>
        </ul>
        <p>
          개인정보 처리에 관한 내용은{" "}
          <Link href="/privacy-policy" style={linkStyle}>
            개인정보 처리방침
          </Link>
          과{" "}
          <Link href="/cookie-policy" style={linkStyle}>
            쿠키 정책
          </Link>
          을 참고해 주세요.
        </p>
      </Section>
    </PolicyPage>
  );
}
