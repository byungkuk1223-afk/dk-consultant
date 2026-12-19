# SEO 설정과 공식 도메인

## 1. 현재 상태 (2026-12-19 기준)

- 공식 도메인 전환 완료. 기본 주소는 `https://www.dk-consultant.com`이고 Vercel이 직접 응답합니다.
- `dk-consultant.com`, `http://` 주소, 운영 `*.vercel.app` 주소는 모두 기본 주소로 308 이동합니다(vercel.app은 `proxy.ts`).
- Production 환경변수 `SITE_URL`이 기본 주소로 설정되어 있습니다. canonical, hreflang, sitemap.xml, robots.txt, Open Graph, JSON-LD는 모두 이 값 하나를 따릅니다(`lib/siteUrl.ts`). 값을 바꾸면 **다시 배포**해야 반영됩니다.
- Preview 배포는 `X-Robots-Tag: noindex`로 색인에서 제외됩니다(`next.config.ts`).
- Google Search Console: 소유 확인 파일 `public/google11a8332c5e8bf2fd.html`, sitemap.xml 제출 완료.
- 네이버 서치어드바이저: 등록하지 않음(해외 노출을 우선하기로 결정). 필요해지면 sitemap.xml과 RSS(`/ko/insights/rss.xml`)를 제출합니다.

## 2. 남은 일

- [ ] Search Console의 색인 생성 보고서에서 2~4주 동안 404와 리디렉션 현황을 확인한다.
- [ ] 주요 옛 주소를 Search Console의 URL 검사로 확인한다.
- [ ] 기존 호스팅은 메일 등 다른 서비스가 쓰지 않는지 확인한 뒤 해지한다. **메일 관련 DNS 레코드(MX, SPF 등 TXT)는 바꾸지 않는다.**
- [ ] GA4 관리 화면에서 `generate_lead`를 주요 이벤트로 지정한다(이벤트가 한 번 수집된 뒤에 목록에 나타남).

## 3. 점검 방법

- 로컬: `npm run build && npm start` 후 `npm run seo:check -- http://localhost:3000`
- 운영 주소에 돌릴 때는 요청 사이에 0.4초를 쉬며, 보안 확인(challenge) 응답을 받으면 바로 멈춥니다. **멈췄다면 곧바로 다시 돌리지 않습니다.**
  2026-12-19에 Googlebot 이름을 쓴 요청 200여 건을 연달아 보낸 뒤 www 주소가 브라우저가 아닌 요청 전체에 403(Vercel Security Checkpoint)을 돌려준 일이 있습니다.
- 페이지 이미지를 추가하면 `node scripts/webp.mjs`로 WebP 사본을 만듭니다. JPG 원본은 Open Graph와 글 이미지에 쓰이므로 지우지 않습니다.

## 4. 옛 PHP 주소

- 규칙: `lib/legacyRedirects.ts`, 시험 목록: `scripts/seo-check.mts`
- 대응하는 페이지가 있으면 301, 없으면 404입니다. 메인으로 일괄 이동시키지 않습니다.
- 광고·분석용 파라미터(`utm_*`, `gclid` 등)는 유지하고 옛 게시판 파라미터만 제거합니다.

## 5. Google 태그와 광고

| 항목 | 상태 |
|---|---|
| Google 태그 | `GTM-KPB3PL3Q` (GA4 `G-YKY2YD73LY`), 2026-12-19 설치, `components/GoogleTag.tsx`. 운영 배포에서만 실행 |
| 문의 전환 | 문의 폼 전송 성공 시 `generate_lead` 이벤트 (`app/(en)/contact/View.tsx`). 폼 내용은 보내지 않음 |
| 문의 메일 | 회사 메일(하이웍스) SMTP로 발송, `app/api/contact/route.ts`. Vercel 환경변수 `SMTP_USER`, `SMTP_PASS` 필요. 함수는 서울(icn1)에서 실행 |
| 개인정보처리방침 | 9항에 Google Analytics 사용을 명시(보관 2개월). GA 설정을 바꾸면 문구도 함께 고친다 |
| 쿠키 동의 창 | 없음. EU 방문자 대상 광고·리마케팅을 시작하기 전에 도입 여부를 결정한다 |
| Ads 태그 | 없음 |
| Googlebot / AdsBot 차단 | 없음 (robots.txt 전체 허용) |
| UTM, gclid | 사이트 안의 모든 리다이렉트에서 유지 |
