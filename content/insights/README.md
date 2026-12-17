# 인사이트(블로그) 글 쓰는 방법

글 하나 = 폴더 하나입니다. 폴더 이름이 주소가 됩니다.
`content/insights/my-article/` → `/insights/my-article`, `/ko/insights/my-article`

| 파일 | 내용 |
|---|---|
| `post.json` | 발행일, 사진, 관련 서비스, 제목과 설명(영문·국문) |
| `ko.md` | 국문 본문 (Markdown) |
| `en.md` | 영문 본문 (Markdown) |

가장 쉬운 방법은 기존 폴더를 복사해 고치는 것입니다. 목록, 홈 화면, 서비스 페이지, sitemap.xml, RSS에는 자동으로 올라갑니다.

## 규칙

- 폴더 이름은 영문 소문자와 하이픈만 쓰고, **발행한 뒤에는 바꾸지 않습니다.** 주소가 바뀌면 기존 링크와 검색 결과가 404가 됩니다.
- 국문과 영문이 모두 있어야 합니다. 하나라도 빠지면 빌드가 실패합니다.
- 본문 제목은 `##`부터 씁니다. `#`(h1)은 페이지 제목에만 씁니다.
- 내부 링크는 두 언어 모두 영문 주소로 씁니다(예: `/services/development`). 국문 페이지에서는 `/ko`가 자동으로 붙습니다.
- `title`은 국문 30자, 영문 65자 안팎, `description`은 국문 110자, 영문 170자 이내로 씁니다. 설명이 이보다 길면 자동으로 줄입니다.
- `services`에는 `engineering`, `commercial`, `financial`, `development` 중에서 고릅니다. 첫 번째가 글의 분류로 표시됩니다.
- 유튜브 영상을 넣으려면 `post.json`에 `video`를 추가합니다(선택). 첫 번째 `##` 제목 바로 앞에 나옵니다. 대표 이미지는 16:9로 `public/img/site`에 둡니다.
  `"video": { "id": "유튜브 영상 ID", "image": "/img/site/….jpg", "length": "2:53", "title": { "en": "…", "ko": "…" } }`
- 내용을 실제로 고쳤을 때만 `"updated": "YYYY-MM-DD"`를 추가합니다.

## 발행 전 확인

- [ ] 고객사 이름과 프로젝트 정보가 공개 가능한 범위인가
- [ ] 수치, 법 조항, 표준계약 조항을 담당 전문가가 확인했는가
- [ ] 관련 서비스나 다른 글로 가는 링크가 있는가
- [ ] `npm run i18n:check`, `npm run build && npm start`, `npm run seo:check -- http://localhost:3000`

네이버 블로그에는 글 전체를 복사하지 말고 요약과 원문 링크만 올립니다.
