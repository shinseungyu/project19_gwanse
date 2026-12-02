import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, Section, ExtLink, linkStyle, listStyle } from "../components/PolicyPage";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "이용약관",
  description:
    "관세계산기(gwanse.kr) 이용약관입니다. 제공 서비스의 범위, 관세 계산 결과의 성격과 한계, 면책, 저작권, 외부 링크와 광고에 관한 사항을 정합니다.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <PolicyPage title="이용약관" updated="2026년 12월 2일">
      <Section title="제1조 목적">
        <p>
          이 약관은 관세계산기(gwanse.kr, 이하 &lsquo;본 사이트&rsquo;)가 제공하는 관세 계산 도구와 해외직구·통관 정보의 이용
          조건을 정합니다. 본 사이트를 이용하면 이 약관에 동의한 것으로 봅니다.
        </p>
      </Section>

      <Section title="제2조 본 사이트의 성격">
        <p>
          본 사이트는 개인이 운영하는 정보 사이트입니다. 관세청·세관 등 정부기관과 관계가 없고, 통관 대행·관세 납부 대행·관세사
          상담을 하지 않습니다.
        </p>
      </Section>

      <Section title="제3조 제공하는 서비스">
        <ul style={listStyle}>
          <li>출발 국가·품목·가격을 입력하면 관세와 부가세를 추정하는 계산기</li>
          <li>여러 건을 함께 들여올 때 면세 한도를 넘는지 확인하는 합산과세 계산기</li>
          <li>면세 한도, 목록통관과 일반통관, 품목별 세율, 개인통관고유부호 등 통관 정보 글</li>
        </ul>
        <p>모든 서비스는 회원가입 없이 무료로 이용할 수 있습니다.</p>
      </Section>

      <Section title="제4조 계산 결과의 성격">
        <p>계산기 결과는 참고용 추정치이며, 실제 세액은 세관의 심사로 정해집니다. 다음과 같은 이유로 실제 세액과 차이가 날 수 있습니다.</p>
        <ul style={listStyle}>
          <li>계산기는 실시간 시장 환율을 쓰지만, 세관은 관세청이 정한 과세환율을 적용합니다.</li>
          <li>품목별 세율은 대표 세율로 단순화했습니다. 실제 세율은 품목분류(HS 코드)에 따라 달라집니다.</li>
          <li>FTA 협정세율, 개별소비세·주세 같은 다른 세금, 특송 운임 기준 등은 반영하지 않았습니다.</li>
          <li>면세 한도를 넘으면 국제 운송비와 보험료를 포함한 금액에 세금이 붙으므로, 이를 입력하지 않으면 세액이 적게 나옵니다.</li>
        </ul>
        <p>
          정확한 세액은 관세청{" "}
          <ExtLink href="https://www.customs.go.kr/kcs/ad/tax/BuyTaxCalculation.do?mi=2853">해외직구물품 예상세액 조회</ExtLink>나
          관세청 고객지원센터(국번 없이 125)에서 확인하시기 바랍니다.
        </p>
      </Section>

      <Section title="제5조 정보의 정확성과 면책">
        <p>
          본 사이트는 관세청 등 공개 자료를 바탕으로 정보를 정리하고, 제도가 바뀌면 확인하는 대로 고칩니다. 그러나 관세 제도와
          면세 한도, 세율은 수시로 바뀔 수 있어 모든 내용이 항상 최신임을 보장하지 않습니다. 이용자가 본 사이트의 정보나 계산
          결과만 믿고 내린 구매·통관 결정으로 생긴 손해에 대해 본 사이트는 책임을 지지 않습니다.
        </p>
      </Section>

      <Section title="제6조 이용자의 의무">
        <p>
          이용자는 본 사이트의 정보를 저가 신고, 타인 명의 도용, 부당한 분할 반입 등 관세법을 어기는 목적으로 이용해서는 안
          됩니다. 본 사이트의 콘텐츠는 합법적인 범위에서 세금을 미리 가늠하고 통관을 준비하도록 돕기 위한 것입니다.
        </p>
      </Section>

      <Section title="제7조 저작권">
        <p>
          본 사이트의 글, 표, 계산기 구성에 대한 저작권은 운영자에게 있습니다. 출처(gwanse.kr)와 원문 링크를 함께 밝히는
          조건으로 일부 인용할 수 있으며, 전문 복제나 재배포는 허용하지 않습니다.
        </p>
      </Section>

      <Section title="제8조 외부 링크와 광고">
        <p>
          본 사이트에는 관세청 등 외부 사이트 링크와 Google AdSense 광고가 포함됩니다. 외부 사이트와 광고주가 제공하는 상품·서비스는
          각 제공자의 책임이며, 본 사이트는 광고 내용을 보증하지 않습니다.
        </p>
      </Section>

      <Section title="제9조 서비스 변경과 중단">
        <p>운영상 필요한 경우 서비스 내용을 바꾸거나 중단할 수 있으며, 가능한 경우 사이트에 미리 알립니다.</p>
      </Section>

      <Section title="제10조 약관 변경">
        <p>약관을 바꾸면 이 페이지에 변경 내용과 최종 업데이트 날짜를 게시합니다.</p>
      </Section>

      <Section title="제11조 준거법">
        <p>이 약관은 대한민국 법률에 따라 해석됩니다.</p>
      </Section>

      <Section title="제12조 문의">
        <p>
          이용약관에 관한 문의는{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
            {CONTACT_EMAIL}
          </a>
          으로 보내 주세요. 개인정보 처리에 관한 내용은{" "}
          <Link href="/privacy-policy" style={linkStyle}>
            개인정보 처리방침
          </Link>
          을 참고해 주세요.
        </p>
      </Section>
    </PolicyPage>
  );
}
