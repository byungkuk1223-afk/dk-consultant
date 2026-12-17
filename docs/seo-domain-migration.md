# SEO 설정과 공식 도메인 전환 절차

## 1. 환경별 동작

| 환경 | 사이트 주소(canonical, sitemap 등) | 색인 |
|---|---|---|
| **현재 운영**: `dk-consultant.vercel.app` (공식 도메인은 iframe으로 표시) | `https://dk-consultant.vercel.app` (코드 기본값) | 허용 |
| **Preview 배포** | 운영과 같음 | `X-Robots-Tag: noindex`로 차단 (Vercel 기본 설정 + `next.config.ts`) |
| **DNS 전환 후 운영** | `SITE_URL` 환경변수의 주소 | 허용 |

canonical, hreflang, sitemap.xml, robots.txt, Open Graph, JSON-LD는 모두 `SITE_URL` 하나를 따릅니다(`lib/siteUrl.ts`).

## 2. 환경변수

| 이름 | DNS 전환 전 | DNS 전환 후 (Production) |
|---|---|---|
| `SITE_URL` | 설정하지 않음 | Vercel에서 기본(Primary)으로 정한 주소. 예: `https://dk-consultant.com` |
| `RESEND_API_KEY` | 기존 값 유지 | 기존 값 유지 |

`SITE_URL`은 빌드할 때 반영되므로 값을 바꾼 뒤 **반드시 다시 배포**해야 합니다.
공식 도메인이 Vercel 사이트를 직접 보여 주기 전에는 설정하지 마세요. 열리지 않는 주소가 canonical과 sitemap에 들어갑니다.

## 3. 전환 절차

### 전환 전
- [ ] 현재 DNS 레코드 전체를 백업한다.
- [ ] **메일 관련 레코드(MX, SPF 등 TXT)는 바꾸지 않는다.** 네임서버는 그대로 두고 웹 레코드만 바꾸는 방식이 안전하다.
- [ ] www가 있는 주소와 없는 주소 중 기본 주소를 하나 정한다.
- [ ] Vercel 요금제가 회사(상업용) 사이트에 맞는지 확인한다.
- [ ] 기존 호스팅의 자료(DB, 첨부파일)를 백업한다.

### 전환 당일
1. Vercel → Project → Settings → Domains에 `dk-consultant.com`과 `www.dk-consultant.com`을 추가하고, 하나를 기본으로, 다른 하나는 기본 주소로 리다이렉트되게 설정한다.
2. Vercel 화면에 표시되는 값으로 DNS의 **웹 레코드(A/CNAME)만** 변경한다.
3. 두 주소 모두 HTTPS로 열리고 인증서 경고가 없는지 확인한다.
4. Production에 `SITE_URL`을 기본 주소로 추가하고 다시 배포한다.
5. 확인한다: `npm run seo:check -- https://<기본 주소>`
6. 메일 송수신을 확인한다.
7. 5번까지 정상이면 Vercel의 Domains에서 `dk-consultant.vercel.app`을 기본 주소로 리다이렉트(308)한다.
   **iframe이 남아 있는 동안에는 하지 않는다.** 두 주소가 서로를 불러올 수 있다.

### 전환 후
- [ ] Google Search Console과 네이버 서치어드바이저에 `sitemap.xml`을 제출한다. 네이버에는 RSS(`/ko/insights/rss.xml`)도 제출한다.
- [ ] 주요 옛 주소를 Search Console의 URL 검사로 확인한다.
- [ ] 2~4주 동안 색인 생성 보고서에서 404와 리디렉션 현황을 확인한다.
- [ ] 기존 호스팅은 메일 등 다른 서비스가 쓰지 않는지 확인한 뒤 해지한다.

### 되돌리기
DNS 웹 레코드를 백업한 값으로 되돌리고, `SITE_URL`을 삭제한 뒤 다시 배포한다. `vercel.app` 리다이렉트를 켰다면 먼저 끈다.

## 4. 옛 PHP 주소

- 규칙: `lib/legacyRedirects.ts`, 시험 목록: `scripts/seo-check.mts`
- 대응하는 페이지가 있으면 301, 없으면 404입니다. 메인으로 일괄 이동시키지 않습니다.
- 광고·분석용 파라미터(`utm_*`, `gclid` 등)는 유지하고 옛 게시판 파라미터만 제거합니다.
- **DNS 전환 전에는 `dk-consultant.vercel.app`에서만 동작합니다.** 공식 도메인의 옛 주소는 기존 호스팅 서버가 응답합니다.

## 5. Google Ads 점검

| 항목 | 상태 |
|---|---|
| Googlebot / AdsBot 차단 | 없음 (robots.txt 전체 허용) |
| UTM, gclid | 사이트 안의 모든 리다이렉트에서 유지 |
| iframe 상태의 공식 도메인 | 광고 도착 페이지로 부적합. 바깥 페이지에 제목·본문이 없고, 주소의 `gclid`/UTM이 iframe 안으로 전달되지 않으며, 다른 도메인을 담은 프레임은 심사에서 거절될 수 있음 |
| Google Analytics / Ads 태그 | `lib/googleTag.ts`. Vercel 환경변수 `NEXT_PUBLIC_GOOGLE_TAG_ID`(`AW-…` 또는 `G-…`)와 `NEXT_PUBLIC_GOOGLE_ADS_INQUIRY`(문의 전환, `AW-…/라벨`)를 넣고 다시 배포하면 켜짐. 방문자가 쿠키 안내에서 동의한 뒤에만 불러옴. 수집 내용을 바꾸면 개인정보처리방침 제9항도 함께 수정 |

집행 전: DNS 전환 → 개인정보처리방침의 쿠키·추적 항목 개정 → 태그 설치(동의 절차 포함) → 문의 완료를 전환으로 설정 순서를 권장합니다.
