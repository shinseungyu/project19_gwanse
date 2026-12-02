import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage, Section, ExtLink, linkStyle, listStyle } from "../components/PolicyPage";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description:
    "관세계산기(gwanse.kr)가 수집하는 정보의 범위와 이용 목적, 보유 기간, 이용자 권리, Google AdSense 등 제3자 쿠키와 맞춤 광고를 끄는 방법을 안내합니다.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="개인정보 처리방침" updated="2026년 12월 2일">
      <Section title="1. 개요">
        <p>
          이 방침은 관세계산기(gwanse.kr, 이하 &lsquo;본 사이트&rsquo;)가 이용자의 정보를 어떻게 수집·이용·보관·파기하는지
          설명합니다. 본 사이트는 관세청·세관 등 정부기관과 무관한 개인 운영 정보 사이트이며, 통관 대행이나 관세 납부를
          접수하지 않습니다.
        </p>
      </Section>

      <Section title="2. 직접 수집하지 않는 정보">
        <p>
          본 사이트에는 회원가입 절차가 없습니다. 이름, 연락처, 주소, 개인통관고유부호처럼 개인을 식별할 수 있는 정보를
          직접 수집하지 않습니다.
        </p>
        <p>
          관세 계산기와 합산과세 계산기에 입력하는 물품 가격, 배송비, 품목, 출발 국가, 병 수는{" "}
          <strong>이용자 브라우저 안에서만 계산되며 본 사이트 서버로 전송되거나 저장되지 않습니다.</strong> 페이지를 벗어나면
          입력값은 사라집니다.
        </p>
      </Section>

      <Section title="3. 자동으로 수집될 수 있는 정보">
        <p>사이트 운영과 통계 분석, 광고 게재 과정에서 아래 정보가 자동으로 수집될 수 있습니다.</p>
        <ul style={listStyle}>
          <li>방문한 페이지, 방문 일시, 머문 시간, 유입 경로</li>
          <li>IP 주소(일부 또는 익명화된 형태), 브라우저 종류, 운영체제, 기기 유형</li>
          <li>광고 서비스가 쿠키 등으로 저장하는 식별자</li>
        </ul>
      </Section>

      <Section title="4. 이용 목적">
        <ul style={listStyle}>
          <li>사이트 운영, 오류 확인과 개선</li>
          <li>방문 통계 분석(Vercel Analytics)</li>
          <li>광고 게재와 광고 성과 측정, 부정 클릭 방지(Google AdSense)</li>
        </ul>
        <p>수집된 정보는 위 목적 외의 용도로 이용하지 않습니다.</p>
      </Section>

      <Section title="5. 외부 서비스와 쿠키">
        <p>본 사이트는 아래 외부 서비스를 이용합니다.</p>
        <ul style={listStyle}>
          <li>
            <strong>Google AdSense</strong> — 광고 게재. Google을 포함한 제3자 공급업체는 쿠키를 사용해 이용자가 본 사이트나
            다른 웹사이트를 방문한 기록을 바탕으로 광고를 게재할 수 있습니다. Google은 광고 쿠키를 통해 Google과 파트너가
            이용자의 사이트 방문 기록에 기반한 광고를 제공할 수 있습니다.
          </li>
          <li>
            <strong>Vercel Analytics</strong> — 페이지 방문 수와 성능을 집계합니다. 쿠키를 사용하지 않는 방식으로 익명
            통계만 수집합니다.
          </li>
          <li>
            <strong>환율 정보 API(open.er-api.com)</strong> — 계산기에 실시간 환율을 표시하기 위해 이용자의 브라우저가 이
            서비스에 환율을 요청합니다. 이 과정에서 IP 주소 같은 일반적인 접속 정보가 해당 서비스에 전달될 수 있으나, 계산기에
            입력한 가격 정보는 전달되지 않습니다.
          </li>
        </ul>
        <p>이용자는 아래 경로에서 맞춤 광고를 직접 끄거나 Google의 쿠키 사용 방식을 확인할 수 있습니다.</p>
        <ul style={listStyle}>
          <li>
            <ExtLink href="https://myadcenter.google.com/">Google 광고 설정(맞춤 광고 사용 중지)</ExtLink>
          </li>
          <li>
            <ExtLink href="https://policies.google.com/technologies/ads">Google이 광고에 쿠키를 사용하는 방법</ExtLink>
          </li>
          <li>
            <ExtLink href="https://policies.google.com/technologies/partner-sites">
              Google 파트너 사이트에서의 데이터 사용 방식
            </ExtLink>
          </li>
        </ul>
      </Section>

      <Section title="6. 쿠키 거부 방법">
        <p>
          브라우저 설정에서 쿠키 저장을 거부하거나 저장된 쿠키를 삭제할 수 있습니다. 쿠키를 모두 차단해도 계산기는 정상적으로
          쓸 수 있지만, 광고가 이용자 관심사와 무관하게 표시될 수 있습니다. 브라우저별 설정 방법은{" "}
          <Link href="/cookie-policy" style={linkStyle}>
            쿠키 정책
          </Link>
          에 정리돼 있습니다.
        </p>
      </Section>

      <Section title="7. 보유 기간과 파기">
        <p>
          본 사이트는 개인을 식별할 수 있는 정보를 직접 보관하지 않습니다. 통계·광고 목적의 자료는 각 외부 서비스의 정책에 따라
          보관되며, 그 서비스가 정한 기간이 지나면 삭제되거나 익명 처리됩니다.
        </p>
        <p>문의 메일로 받은 이메일 주소와 내용은 답변과 기록 확인에 필요한 기간 동안만 보관하고, 목적을 다하면 삭제합니다.</p>
      </Section>

      <Section title="8. 제3자 제공">
        <p>
          본 사이트는 이용자의 정보를 판매하거나 대여하지 않습니다. 법령에 따라 요구되는 경우를 제외하고 제3자에게 제공하지
          않습니다.
        </p>
      </Section>

      <Section title="9. 이용자의 권리">
        <p>
          이용자는 자신의 정보에 대한 열람·정정·삭제·처리정지를 요청할 수 있습니다. 본 사이트는 개인 식별 정보를 보관하지
          않으므로, 광고·분석 서비스가 수집한 자료는 위 5번의 설정 페이지에서 직접 관리할 수 있습니다. 그 밖의 요청은 아래
          이메일로 접수해 주세요.
        </p>
      </Section>

      <Section title="10. 아동의 개인정보">
        <p>본 사이트는 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>
      </Section>

      <Section title="11. 외부 링크">
        <p>
          본 사이트는 관세청, 관세청 전자통관시스템(유니패스) 등 외부 사이트로 연결되는 링크를 포함합니다. 링크된 사이트의
          개인정보 처리에는 해당 사이트의 방침이 적용됩니다.
        </p>
      </Section>

      <Section title="12. 방침 변경">
        <p>이 방침이 바뀌면 이 페이지에 변경 내용과 최종 업데이트 날짜를 게시합니다.</p>
      </Section>

      <Section title="13. 문의처">
        <p>개인정보 처리에 관한 문의는 아래 이메일로 보내 주세요. 영업일 기준 2~3일 안에 답변하는 것을 목표로 합니다.</p>
        <p>
          이메일:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </PolicyPage>
  );
}
