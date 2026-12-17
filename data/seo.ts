// Title and description of each fixed page for search results and link previews, in both languages.
// Change English and Korean together. Detail pages (projects, markets, services, team experience) take theirs
// from the page data in lib/seo.ts. The company name is added to every title except the home page.
type Text = { title: string; description: string };

export const SEO_PAGES: Record<string, { en: Text; ko: Text }> = {
  "/": {
    en: {
      title: "DK Consultants (DKC) | Energy & Infrastructure Advisory",
      description: "DK Consultants (DKC) is a Korean advisory firm that works for project owners, combining engineering management, contract advisory, and project finance for power and carbon capture projects.",
    },
    ko: {
      title: "디케이컨설턴츠(DKC) | 에너지·인프라 전문 컨설팅",
      description: "디케이컨설턴츠(DK Consultants, DKC)는 사업주를 위해 발전·탄소포집 프로젝트의 엔지니어링 관리, 계약 자문, 프로젝트 파이낸스를 한 팀으로 수행하는 자문사입니다.",
    },
  },
  "/about": {
    en: { title: "Who We Are", description: "DK Consultants (DKC) manages the engineering of power and carbon capture projects on the owner's side and carries the same technical baseline into contracts and financing." },
    ko: { title: "회사 소개", description: "디케이컨설턴츠(DKC)는 사업주 편에서 발전·탄소포집 프로젝트의 엔지니어링을 관리하고, 같은 기술 기준을 계약과 금융까지 이어 갑니다." },
  },
  "/people": {
    en: { title: "Our People", description: "Meet the DKC team: power plant and process engineers working alongside contract and project finance specialists on the owner's side." },
    ko: { title: "구성원", description: "발전소·공정 엔지니어와 계약·프로젝트 파이낸스 전문가가 한 팀으로 일하는 DKC의 구성원을 소개합니다." },
  },
  "/delivery": {
    en: { title: "How We Deliver", description: "How DKC runs an owner-side mandate: one project director, one baseline, stage decisions taken by the owner, and a documented review of every deliverable." },
    ko: { title: "수행 방식", description: "총괄 책임자 한 명, 하나의 기준, 사업주가 내리는 단계별 의사결정, 문서화된 성과물 검토까지 DKC의 업무 수행 방식을 설명합니다." },
  },
  "/services": {
    en: { title: "Services", description: "Engineering management, commercial and contract advisory, financial advisory, and bankable feasibility studies, delivered by one DKC team on one project baseline." },
    ko: { title: "서비스", description: "엔지니어링 관리, 사업·계약 자문, 금융 자문, 금융조달용 타당성조사를 DKC 한 팀이 하나의 프로젝트 기준으로 수행합니다." },
  },
  "/markets": {
    en: { title: "Markets", description: "DKC advises on power generation, carbon capture and low-carbon fuels, environmental infrastructure, and industrial and public infrastructure projects." },
    ko: { title: "시장 분야", description: "DKC는 발전, 탄소포집·저탄소 연료, 환경 인프라, 산업·공공 인프라 프로젝트를 자문합니다." },
  },
  "/projects": {
    en: { title: "Projects", description: "Feasibility studies and advisory mandates delivered by DKC in power, renewables, carbon capture, environmental, and industrial infrastructure worldwide." },
    ko: { title: "프로젝트", description: "발전, 재생에너지, 탄소포집, 환경, 산업 인프라 분야에서 DKC가 세계 각국에서 수행한 타당성조사와 자문 실적입니다." },
  },
  "/team-experience": {
    en: { title: "Team Experience", description: "Power and carbon capture plants that DKC's engineers engineered, built, and commissioned with previous employers before joining DKC." },
    ko: { title: "구성원 수행 경력", description: "DKC 엔지니어들이 입사 전 소속 회사에서 설계·건설·시운전한 발전소와 탄소포집 설비를 소개합니다." },
  },
  "/clients": {
    en: { title: "Clients", description: "Public financiers, energy companies, and contractors that have engaged DKC for an independent technical, commercial, and financial view." },
    ko: { title: "고객", description: "독립적인 기술·사업·금융 검토를 위해 DKC와 함께한 공공 금융기관, 에너지 기업, 건설사를 소개합니다." },
  },
  "/insights": {
    en: { title: "Insights", description: "Practical articles from DKC on power plant feasibility studies, EPC contracts, owner's engineering, and project finance, written for owners and lenders." },
    ko: { title: "인사이트", description: "발전소 타당성조사, EPC 계약, 사업주 엔지니어링 관리, 프로젝트 파이낸스를 사업주와 금융기관의 눈높이에서 풀어 쓴 DKC의 실무 글입니다." },
  },
  "/career": {
    en: { title: "Careers", description: "Careers at DKC for engineers and advisors who want to see power and carbon capture projects through on the owner's side." },
    ko: { title: "채용", description: "사업주 편에서 발전·탄소포집 프로젝트를 끝까지 함께할 엔지니어와 자문 인력을 위한 DKC 채용 안내입니다." },
  },
  "/contact": {
    en: { title: "Contact Us", description: "Contact DK Consultants (DKC) in Seongnam, Korea, about engineering management, contract advisory, project finance, or a feasibility study." },
    ko: { title: "문의하기", description: "엔지니어링 관리, 계약 자문, 프로젝트 파이낸스, 타당성조사에 관해 경기도 성남의 디케이컨설턴츠(DKC)에 문의하세요." },
  },
  "/privacy": {
    en: { title: "Privacy Policy", description: "How DK Consultants handles personal information received through this website." },
    ko: { title: "개인정보처리방침", description: "디케이컨설턴츠가 이 웹사이트를 통해 받은 개인정보를 처리하는 방법을 안내합니다." },
  },
};
