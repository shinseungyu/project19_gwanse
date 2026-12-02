import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, Section, ExtLink, linkStyle, listStyle } from "../components/PolicyPage";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "쿠키 정책",
  description:
    "관세계산기(gwanse.kr)에서 쓰이는 쿠키의 종류와 목적, Google AdSense 광고 쿠키, 브라우저별 쿠키 차단 방법과 맞춤 광고를 끄는 방법을 안내합니다.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <PolicyPage title="쿠키 정책" updated="2026년 12월 2일">
      <Section title="쿠키란 무엇인가요">
        <p>
          쿠키는 웹사이트를 방문할 때 브라우저에 저장되는 작은 텍스트 파일입니다. 사이트가 방문자의 설정을 기억하거나, 광고
          서비스가 같은 광고를 너무 자주 보여주지 않도록 조절하는 데 쓰입니다. 쿠키에는 이름이나 연락처 같은 정보가 직접 담기지
          않습니다.
        </p>
      </Section>

      <Section title="본 사이트가 직접 만드는 쿠키">
        <p>
          관세계산기는 로그인이나 장바구니 기능이 없어 사이트 운영을 위해 직접 만드는 쿠키가 없습니다. 계산기에 입력한 금액도
          쿠키나 서버에 저장하지 않습니다.
        </p>
      </Section>

      <Section title="외부 서비스가 쓰는 쿠키">
        <ul style={listStyle}>
          <li>
            <strong>광고 쿠키 (Google AdSense)</strong> — 광고를 게재하고, 같은 광고가 반복되는 횟수를 조절하고, 부정 클릭을
            걸러내는 데 쓰입니다. Google을 포함한 제3자 공급업체는 쿠키를 사용해 이용자가 본 사이트나 다른 사이트를 방문한 기록을
            바탕으로 광고를 보여줄 수 있습니다. 광고 스크립트가 본 사이트 도메인에 광고용 쿠키(예: __gads, __gpi)를 저장할 수도
            있습니다.
          </li>
          <li>
            <strong>방문 통계 (Vercel Analytics)</strong> — 쿠키를 쓰지 않는 방식으로 페이지 방문 수와 성능만 익명으로
            집계합니다.
          </li>
        </ul>
      </Section>

      <Section title="맞춤 광고 끄기">
        <p>쿠키를 지우지 않고 관심사 기반 광고만 끌 수도 있습니다.</p>
        <ul style={listStyle}>
          <li>
            <ExtLink href="https://myadcenter.google.com/">Google 내 광고 센터</ExtLink>에서 맞춤 광고를 사용 중지할 수
            있습니다.
          </li>
          <li>
            Google이 광고에 쿠키를 어떻게 쓰는지는{" "}
            <ExtLink href="https://policies.google.com/technologies/ads">Google 광고 정책 안내</ExtLink>에서 확인할 수
            있습니다.
          </li>
        </ul>
        <p>맞춤 광고를 꺼도 광고 자체는 계속 표시되며, 관심사와 무관한 광고가 나올 수 있습니다.</p>
      </Section>

      <Section title="브라우저에서 쿠키 차단하기">
        <p>브라우저마다 메뉴 이름이 조금씩 다르고 버전에 따라 바뀔 수 있습니다. 대략적인 위치는 다음과 같습니다.</p>
        <ul style={listStyle}>
          <li>
            <strong>Chrome</strong>: 설정 → 개인정보 보호 및 보안 → 서드 파티 쿠키
          </li>
          <li>
            <strong>Edge</strong>: 설정 → 쿠키 및 사이트 권한 → 쿠키 및 사이트 데이터 관리 및 삭제
          </li>
          <li>
            <strong>Safari(iPhone)</strong>: 설정 앱 → Safari → 크로스 사이트 추적 방지 / 모든 쿠키 차단
          </li>
          <li>
            <strong>Safari(Mac)</strong>: Safari → 설정 → 개인정보 보호
          </li>
        </ul>
        <p>
          쿠키를 모두 차단해도 관세 계산기와 글은 정상적으로 이용할 수 있습니다. 다만 다른 사이트의 로그인 상태 등이 함께
          풀릴 수 있습니다.
        </p>
      </Section>

      <Section title="관련 문서와 문의">
        <p>
          수집 정보와 보관 기간은{" "}
          <Link href="/privacy-policy" style={linkStyle}>
            개인정보 처리방침
          </Link>
          에서 자세히 안내합니다. 쿠키에 관한 문의는{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
            {CONTACT_EMAIL}
          </a>
          으로 보내 주세요.
        </p>
      </Section>
    </PolicyPage>
  );
}
