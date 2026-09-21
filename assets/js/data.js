/**
 * Site content. Edit this file to update text across the site —
 * components read from here instead of hard-coded markup.
 * Every translatable field is { vi, en }.
 */

export const profile = {
  name: "Phạm Thị Thùy Giang",
  initials: "PTG",
  role: { vi: "Business Analyst", en: "Business Analyst" },
  portraitUrl: "/assets/img/portrait.jpg",
  email: "thuygiang0902.nb@gmail.com",
  linkedin: "https://linkedin.com/in/thuygiang0902",
  github: "https://github.com/giangptt-datapot",
  cvUrl: "/assets/cv/CV-Pham-Thi-Thuy-Giang.pdf",
};

export const highlights = [
  {
    value: "2",
    label: { vi: "hệ thống production đã đóng góp", en: "production systems contributed to" },
  },
  {
    value: "155",
    label: { vi: "issue / yêu cầu đã phân tích và theo dõi", en: "issues / requirements analyzed & tracked" },
  },
  {
    value: "322",
    label: { vi: "PR phối hợp triển khai", en: "PRs coordinated & shipped" },
  },
  {
    value: "944",
    label: { vi: "đóng góp kỹ thuật trực tiếp (commits)", en: "hands-on technical contributions (commits)" },
  },
];

export const highlightNote = {
  vi: "Số liệu phản ánh hoạt động phân tích, phối hợp phát triển và triển khai hệ thống trong giai đoạn 02/2026 – hiện tại.",
  en: "Figures reflect analysis, development coordination and delivery activity across the period Feb 2026 – present.",
};

export const journey = [
  {
    time: { vi: "09/2021 – 07/2025", en: "Sep 2021 – Jul 2025" },
    title: { vi: "Hệ thống thông tin quản lý · Trường đại học kỹ thuật tại Hà Nội", en: "Management Information Systems · Technical university in Hanoi" },
    desc: {
      vi: "Học Hệ thống thông tin quản lý; tham gia đội hỗ trợ triển khai hệ thống sinh viên và giữ vai trò Trưởng mảng Truyền thông.",
      en: "Studied Management Information Systems; supported a student-system rollout and led its communications workstream.",
    },
  },
  {
    time: { vi: "01/2024 – 06/2025", en: "Jan 2024 – Jun 2025" },
    title: { vi: "Business Analyst / Data Analyst — dự án doanh nghiệp", en: "Business Analyst / Data Analyst — enterprise projects" },
    desc: {
      vi: "Phân tích nghiệp vụ và dữ liệu cho các dự án ERP và hệ thống quản trị tài chính, cùng một dự án phân tích dữ liệu chứng khoán cá nhân.",
      en: "Business and data analysis for ERP and financial-management projects, alongside a personal stock-data analysis project.",
    },
  },
  {
    time: { vi: "02/2026 – hiện tại", en: "Feb 2026 – present" },
    title: { vi: "Business Analyst độc lập", en: "Independent Business Analyst" },
    desc: {
      vi: "Phân tích nghiệp vụ, thiết kế quy trình và theo dõi giải pháp từ đặc tả yêu cầu đến QA/UAT, release và phản hồi sau production.",
      en: "Business analysis, process design, and end-to-end delivery follow-through—from requirements through QA/UAT, release, and production feedback.",
    },
  },
  {
    time: { vi: "02/2026 – hiện tại", en: "Feb 2026 – present" },
    title: { vi: "Triển khai giải pháp trên production", en: "Delivering solutions into production" },
    desc: {
      vi: "Kết nối business, data và engineering khi triển khai nền tảng vận hành và website công khai—từ portal người dùng, tích hợp Microsoft Graph đến pipeline nội dung.",
      en: "Connecting business, data, and engineering while delivering an operations platform and public website—from user portals and Microsoft Graph integration to content pipelines.",
    },
  },
];

export const expertise = [
  {
    title: { vi: "Business Analysis", en: "Business Analysis" },
    desc: {
      vi: "Làm rõ những vấn đề nghiệp vụ còn mơ hồ, chuyển hoá thành scope, flow và acceptance criteria mà một đội ngũ có thể triển khai được ngay.",
      en: "Turning ambiguous business problems into scope, flows and acceptance criteria a team can actually build against.",
    },
    items: [
      { vi: "Phân tích yêu cầu nghiệp vụ (BRD/FRD, use-case, flow mapping)", en: "Business requirements analysis (BRD/FRD, use cases, flow mapping)" },
      { vi: "Audit hệ thống & schema dữ liệu", en: "System and data-schema audits" },
      { vi: "Thiết kế quy trình vận hành", en: "Operating-process design" },
      { vi: "QA / UAT & kiểm thử E2E", en: "QA / UAT & end-to-end testing" },
      { vi: "Làm việc với nhiều vai trò liên quan (coordinator, giảng viên, trợ giảng...)", en: "Cross-role stakeholder collaboration (coordinators, trainers, teaching assistants...)" },
    ],
  },
  {
    title: { vi: "Product & Operations", en: "Product & Operations" },
    desc: {
      vi: "Thiết kế và theo dõi các quy trình vận hành hằng ngày, kết nối nhu cầu thực tế của người vận hành với trải nghiệm sản phẩm.",
      en: "Designing and following through on day-to-day operating processes, connecting real operator needs with the product experience.",
    },
    items: [
      { vi: "RBAC & phân quyền hệ thống", en: "RBAC & system permissions" },
      { vi: "Tối ưu vận hành trung tâm đào tạo: lịch học, điểm danh, bài tập", en: "Training-center operations: scheduling, attendance, assignments" },
      { vi: "Release management — chủ trì các đợt promote dev → main go-live", en: "Release management — leading dev → main go-live promotions" },
      { vi: "Trải nghiệm người dùng Trainer/Learner Portal", en: "Trainer/Learner Portal user experience" },
    ],
  },
  {
    title: { vi: "Data & BI", en: "Data & BI" },
    desc: {
      vi: "Dùng dữ liệu để kiểm tra chất lượng, phát hiện điểm nghẽn vận hành và hỗ trợ ra quyết định — không chỉ dừng ở việc dựng báo cáo.",
      en: "Using data to check quality, surface operational bottlenecks and support decisions — not just building reports.",
    },
    items: [
      { vi: "SQL cho phân tích dữ liệu", en: "SQL for data analysis" },
      { vi: "Power BI / Microsoft Fabric (Direct Lake, PBIP)", en: "Power BI / Microsoft Fabric (Direct Lake, PBIP)" },
      { vi: "Python (pandas) để làm sạch & xử lý dữ liệu", en: "Python (pandas) for data cleaning & processing" },
      { vi: "Thiết kế & tối ưu index cho truy vấn (CRM lead-pool)", en: "Query and index design (CRM lead-pool)" },
      { vi: "Ra quyết định dựa trên dữ liệu", en: "Data-driven decision making" },
    ],
  },
  {
    title: { vi: "Technical Collaboration", en: "Technical Collaboration" },
    desc: {
      vi: "Làm việc trực tiếp trong codebase cùng kỹ sư để rút ngắn khoảng cách giữa yêu cầu nghiệp vụ và tính năng chạy thật trên production.",
      en: "Working directly in the codebase alongside engineers to shorten the distance between a business requirement and a feature actually running in production.",
    },
    items: [
      { vi: "Next.js / TypeScript, PostgreSQL / Drizzle ORM", en: "Next.js / TypeScript, PostgreSQL / Drizzle ORM" },
      { vi: "Microsoft Graph & Teams API (điểm danh tự động)", en: "Microsoft Graph & Teams API (automated attendance)" },
      { vi: "Git / GitHub — quản lý issue, review PR, điều phối release", en: "Git / GitHub — issue management, PR review, release coordination" },
      { vi: "Làm việc trực tiếp trên codebase thật cùng kỹ sư; AI-assisted development", en: "Working directly in the codebase alongside engineers; AI-assisted development" },
    ],
  },
];

/**
 * Selected work — full case studies. `slug` maps to /projects/<slug>.html
 * for entries that have a dedicated detail page.
 */
export const projects = [
  {
    slug: "datapot-operations-platform",
    kicker: { vi: "Sản phẩm vận hành · EdTech", en: "Operations product · EdTech" },
    name: { vi: "Nền tảng vận hành cho trung tâm đào tạo nghề", en: "Vocational-training operations platform" },
    company: "EdTech",
    time: { vi: "02/2026 – hiện tại", en: "Feb 2026 – present" },
    role: { vi: "Business Analyst · Delivery contributor", en: "Business Analyst · Delivery contributor" },
    summary: {
      vi: "Nền tảng vận hành hợp nhất các luồng LMS, cổng dành cho giảng viên và học viên, CRM và quản trị nội dung.",
      en: "An operations platform unifying LMS workflows, trainer and learner portals, CRM, and content management.",
    },
    problem: {
      vi: "Trung tâm đào tạo cần một nền tảng vận hành hợp nhất — lớp học, điểm danh, học viên, giảng viên, CRM — thay vì rời rạc qua nhiều công cụ và quy trình thủ công.",
      en: "The training center needed one unified operations platform — classes, attendance, learners, trainers, CRM — instead of fragmented tools and manual processes.",
    },
    myRole: {
      vi: "Phân tích nghiệp vụ và audit hệ thống, sau đó trực tiếp tham gia xây dựng tính năng trên hệ thống thật — từ đặc tả yêu cầu đến triển khai production.",
      en: "Business analysis and system audits, then hands-on feature development on the live system — from requirements to production deployment.",
    },
    whatIDid: [
      { vi: "Learner Portal: dashboard, lịch học calendar (day/week/month), ghi nhận điểm danh & bài tập (epic đa giai đoạn)", en: "Learner Portal: dashboard, calendar view (day/week/month), attendance & assignment tracking (multi-phase epic)" },
      { vi: "Trainer Portal: session detail, tái tổ chức tab, tối ưu responsive mobile", en: "Trainer Portal: session detail, tab reorganization, mobile-responsive optimization" },
      { vi: "Tích hợp Microsoft Teams/Graph: đồng bộ điểm danh qua callRecords/attendanceRecords, xử lý matching meeting-organizer, bootstrap subscription", en: "Microsoft Teams/Graph integration: attendance sync via callRecords/attendanceRecords, meeting-organizer matching, subscription bootstrap" },
      { vi: "CI/CD & hạ tầng: xử lý race condition Postgres readiness, drizzle-kit migrate, serialize VM run-command", en: "CI/CD & infrastructure: fixing Postgres readiness race conditions, drizzle-kit migrations, serializing VM run-commands" },
      { vi: "CRM: rework bộ lọc Leads, tối ưu index cho lead-pool", en: "CRM: reworked lead filters, optimized indexing for the lead pool" },
      { vi: "CMS/MCP & RBAC: mở rộng write surface, fix phân quyền finance", en: "CMS/MCP & RBAC: extended the write surface, fixed finance permission issues" },
    ],
    outcome: {
      vi: "Hợp nhất các luồng vận hành cốt lõi — lớp học, điểm danh, học viên, giảng viên, CRM — trên một nền tảng duy nhất, giảm phụ thuộc vào thao tác và đối soát thủ công.",
      en: "Unified the core operating flows — classes, attendance, learners, trainers, CRM — onto a single platform, reducing reliance on manual work and reconciliation.",
    },
    evidence: [
      { value: "839", label: { vi: "commits", en: "commits" } },
      { value: "269 / 286", label: { vi: "PR merged / mở", en: "PRs merged / opened" } },
      { value: "144", label: { vi: "issue phân tích & tạo", en: "issues analyzed & authored" } },
    ],
    hasDetailPage: true,
  },
  {
    slug: "datapot-website-cms",
    kicker: { vi: "Website công khai · EdTech", en: "Public website · EdTech" },
    name: { vi: "Nền tảng website tuyển sinh & quản trị nội dung (Next.js 16)", en: "Admissions & content website platform (Next.js 16)" },
    company: "EdTech",
    time: { vi: "06/2026 – 08/2026", en: "Jun 2026 – Aug 2026" },
    role: { vi: "Business Analyst · Delivery contributor", en: "Business Analyst · Delivery contributor" },
    summary: {
      vi: "Website tuyển sinh & nội dung công khai, tách riêng khỏi nền tảng vận hành nội bộ.",
      en: "A public admissions and content website, split out from the internal operations platform.",
    },
    problem: {
      vi: "Website tuyển sinh cần tách khỏi hệ thống vận hành nội bộ, đồng thời xử lý nợ kỹ thuật phát sinh khi migrate nội dung từ CMS cũ sang nền tảng mới.",
      en: "The admissions site needed to be separated from the internal operations system while resolving technical debt from migrating content off a legacy CMS onto the new platform.",
    },
    myRole: {
      vi: "Phân tích và triển khai các luồng nội dung, redirect và checkout; hỗ trợ điều phối một số đợt release.",
      en: "Analyzed and implemented content, redirect, and checkout flows; supported coordination for several release cycles.",
    },
    whatIDid: [
      { vi: "Redirect/proxy pipeline: chuẩn hoá redirect từ CMS cũ, fix loopback fallback, dọn dẹp legacy redirect map", en: "Redirect/proxy pipeline: standardized redirects from the legacy CMS, fixed loopback fallback, cleaned up the legacy redirect map" },
      { vi: "CMS-driven content: page-builder cho Landing Page, Form Builder, render nội dung trực tiếp từ CMS Product", en: "CMS-driven content: Landing Page builder, Form Builder, rendering content directly from the CMS Product model" },
      { vi: "E-commerce: luồng chọn hình thức học Hybrid (Online/Offline) tại checkout", en: "E-commerce: hybrid (online/offline) study-mode selection at checkout" },
      { vi: "Bảo mật & hiệu năng: vá CVE (nanoid, sharp), đồng bộ ISR cache revalidate tag", en: "Security & performance: patched CVEs (nanoid, sharp), synchronized ISR cache revalidate tags" },
      { vi: "Release management: chủ trì nhiều đợt promote dev → main go-live", en: "Release management: led multiple dev → main go-live promotions" },
    ],
    outcome: {
      vi: "Tách website tuyển sinh khỏi hệ thống vận hành nội bộ và chuẩn hoá pipeline redirect, hỗ trợ quá trình chuyển đổi nội dung và release ổn định hơn.",
      en: "Separated the admissions website from the internal operations system and standardized the redirect pipeline, supporting a more stable content migration and release process.",
    },
    evidence: [
      { value: "105", label: { vi: "commits", en: "commits" } },
      { value: "53 / 55", label: { vi: "PR merged / mở", en: "PRs merged / opened" } },
      { value: "11", label: { vi: "issue phân tích & tạo", en: "issues analyzed & authored" } },
    ],
    hasDetailPage: true,
  },
  {
    slug: null,
    kicker: { vi: "Dự án ERP · Bán lẻ", en: "ERP project · Retail" },
    name: { vi: "Hệ thống ERP cho doanh nghiệp thời trang", en: "ERP system for a fashion retail business" },
    company: { vi: "Thời trang · Bán lẻ", en: "Fashion retail" },
    time: { vi: "01/2025 – 06/2025", en: "Jan 2025 – Jun 2025" },
    role: { vi: "Business Analyst, Data Analyst", en: "Business Analyst, Data Analyst" },
    summary: {
      vi: "Phân tích yêu cầu và điều phối chuyển đổi dữ liệu cho một hệ thống ERP mới, tập trung vào phân hệ Tài chính – Sản phẩm.",
      en: "Requirements analysis and data-migration coordination for a new ERP system, focused on the Finance – Product modules.",
    },
    problem: {
      vi: "Quy trình giữa các phòng Kế toán, Bán hàng và Kho vận còn rời rạc; doanh nghiệp cần một hệ thống ERP hợp nhất thay thế hệ thống cũ.",
      en: "Processes across Accounting, Sales and Warehouse were disconnected; the company needed a unified ERP system to replace the old one.",
    },
    myRole: {
      vi: "Khảo sát và thu thập yêu cầu người dùng, phân tích quy trình nghiệp vụ hiện tại và đề xuất cải tiến cho phân hệ Tài chính – Sản phẩm.",
      en: "Gathered user requirements, analyzed current business processes, and proposed improvements for the Finance – Product modules.",
    },
    whatIDid: [
      { vi: "Khảo sát, thu thập yêu cầu người dùng từ các phòng Kế toán, Bán hàng và Kho vận", en: "Surveyed and gathered user requirements from Accounting, Sales and Warehouse" },
      { vi: "Phân tích quy trình nghiệp vụ hiện tại, xác định điểm nghẽn và đề xuất cải tiến cho phân hệ Tài chính – Sản phẩm", en: "Analyzed current business processes, identified bottlenecks, and proposed improvements for the Finance – Product modules" },
      { vi: "Thực hiện ETL dữ liệu từ hệ thống cũ sang hệ thống mới", en: "Performed ETL of data from the old system to the new one" },
      { vi: "Trực quan hóa dữ liệu bằng Power BI hỗ trợ doanh nghiệp ra quyết định", en: "Built Power BI visualizations to support business decision-making" },
    ],
    outcome: {
      vi: "Hỗ trợ doanh nghiệp chuẩn hoá dữ liệu và quy trình Tài chính – Sản phẩm khi chuyển sang hệ thống ERP mới.",
      en: "Helped the company standardize Finance–Product data and processes while moving onto the new ERP system.",
    },
    evidence: [],
    hasDetailPage: false,
  },
  {
    slug: null,
    kicker: { vi: "Dự án Data & BI · Tài chính", en: "Data & BI project · Finance" },
    name: { vi: "Hệ thống quản trị và phân tích tài chính đa đơn vị", en: "Multi-entity financial management & analytics system" },
    company: { vi: "Tài chính · Đa đơn vị", en: "Finance · Multi-entity" },
    time: { vi: "09/2024 – 01/2025", en: "Sep 2024 – Jan 2025" },
    role: { vi: "Business Analyst, Data Analyst", en: "Business Analyst, Data Analyst" },
    summary: {
      vi: "Xây dựng hệ thống phân tích dữ liệu tài chính tập trung cho 5 công ty thành viên của một tập đoàn.",
      en: "Built a centralized financial data-analytics system for 5 member companies of a corporate group.",
    },
    problem: {
      vi: "Tập đoàn cần một góc nhìn tài chính hợp nhất trên 5 công ty thành viên, thay vì báo cáo rời rạc theo từng đơn vị.",
      en: "The group needed a unified financial view across 5 member companies instead of fragmented per-entity reporting.",
    },
    myRole: {
      vi: "Phân tích quy trình nghiệp vụ tài chính hiện tại, đề xuất bộ chỉ số đánh giá hiệu quả tài chính (KPI) và thiết kế mô hình dữ liệu phù hợp.",
      en: "Analyzed current financial processes, proposed a set of financial KPIs, and designed the underlying data model.",
    },
    whatIDid: [
      { vi: "Phân tích quy trình nghiệp vụ tài chính hiện tại và xây dựng hệ thống phân tích dữ liệu tập trung cho 5 công ty thành viên", en: "Analyzed current financial processes and built a centralized data-analytics system for 5 member companies" },
      { vi: "Đề xuất bộ chỉ số đánh giá hiệu quả tài chính (KPI), thiết kế mô hình dữ liệu phù hợp", en: "Proposed a set of financial performance KPIs and designed a suitable data model" },
      { vi: "Công nghệ: SQL Server, Power BI", en: "Technology: SQL Server, Power BI" },
    ],
    outcome: {
      vi: "Cung cấp một góc nhìn tài chính hợp nhất trên các công ty thành viên, thay thế báo cáo rời rạc theo từng đơn vị.",
      en: "Delivered a unified financial view across member companies, replacing fragmented per-entity reporting.",
    },
    evidence: [],
    hasDetailPage: false,
  },
];

/** Smaller / self-directed work, shown as lighter cards (no dedicated detail page). */
export const otherWork = [
  {
    kicker: { vi: "BA Take-Home Test", en: "BA take-home assessment" },
    name: { vi: "Hệ thống quản lý lịch dạy", en: "Teaching-schedule management system" },
    desc: {
      vi: "Phân tích & prototype luồng xác nhận lịch, đổi/hủy lịch, xử lý xung đột cho 3 vai trò: Coordinator, Giảng viên, Trợ giảng.",
      en: "Analysis and prototype for schedule confirmation, rescheduling/cancellation and conflict handling across three roles: coordinator, trainer, teaching assistant.",
    },
    href: null,
    cta: { vi: "Case study nội bộ", en: "Internal case study" },
  },
  {
    kicker: { vi: "Dự án cá nhân · Data Analyst", en: "Personal project · Data Analyst" },
    name: { vi: "Phân tích dữ liệu chứng khoán", en: "Stock data analysis" },
    desc: {
      vi: "Thu thập dữ liệu giá cổ phiếu từ các API mở, làm sạch bằng Python (pandas) và trực quan hóa bằng Power BI để đánh giá định kỳ (giá trị hợp lý, tăng trưởng, P/E...), hỗ trợ quyết định mua/bán cho danh mục cá nhân.",
      en: "Collected stock price data from public APIs, cleaned it with Python (pandas), and visualized it in Power BI for periodic evaluation (fair value, growth, P/E...) to support personal-portfolio buy/sell decisions.",
    },
    href: null,
    cta: { vi: "01/2024 – 07/2024", en: "Jan 2024 – Jul 2024" },
  },
];

export const education = {
  university: { vi: "Trường đại học kỹ thuật tại Hà Nội", en: "Technical university in Hanoi" },
  major: { vi: "Hệ thống thông tin quản lý", en: "Management Information Systems" },
  time: { vi: "09/2021 – 07/2025", en: "Sep 2021 – Jul 2025" },
  gpa: { vi: "3.66/4.0", en: "3.66/4.0" },
  coursework: [
    { vi: "Xác suất thống kê", en: "Probability & Statistics" },
    { vi: "Cơ sở dữ liệu", en: "Database Systems" },
    { vi: "Cấu trúc dữ liệu và giải thuật", en: "Data Structures & Algorithms" },
    { vi: "Data Warehouse and Business Intelligence", en: "Data Warehouse and Business Intelligence" },
    { vi: "Phân tích số liệu", en: "Data Analysis" },
    { vi: "Toán kinh tế", en: "Mathematical Economics" },
  ],
  highlights: [
    {
      title: { vi: "Giấy khen cấp trường", en: "University-level merit certificate" },
      desc: {
        vi: "Cho sinh viên có nhiều đóng góp tích cực — năm học 2021–2022 và 2022–2023.",
        en: "Awarded for active positive contributions — academic years 2021–2022 and 2022–2023.",
      },
    },
    {
      title: { vi: "Danh hiệu sinh viên cấp trường", en: "University-level student recognition" },
      desc: { vi: "Năm học 2022–2023.", en: "Academic year 2022–2023." },
    },
  ],
};

/** University & community activities. */
export const activities = [
  {
    org: { vi: "Đội hỗ trợ triển khai hệ thống sinh viên", en: "Student-system rollout support team" },
    category: { vi: "Lãnh đạo", en: "Leadership" },
    role: { vi: "Trưởng mảng Truyền thông", en: "Head of Communications" },
    time: { vi: "2021 – 2023", en: "2021 – 2023" },
    description: {
      vi: "Tham gia đội ngũ hỗ trợ triển khai hệ thống sinh viên, phụ trách mảng truyền thông trong suốt quá trình triển khai.",
      en: "Supported a student-system rollout team and was responsible for the communications workstream throughout the rollout.",
    },
    contribution: {
      vi: "Xây dựng kế hoạch truyền thông, viết bài và quản lý fanpage hệ thống sinh viên; hỗ trợ các sự kiện và hoạt động dành cho sinh viên.",
      en: "Built the communications plan, wrote content, and managed the student-system fanpage; supported student-facing events and activities.",
    },
    result: {
      vi: "Duy trì và phát triển kênh truyền thông cho hệ thống sinh viên.",
      en: "Maintained and developed the communications channel for the student system.",
    },
  },
];

export const activitiesNote = {
  vi: "Sẽ tiếp tục cập nhật thêm các hoạt động khác tại đây.",
  en: "More activities will be added here over time.",
};

/** Achievements & certifications. */
export const achievements = [
  {
    type: { vi: "Chứng chỉ", en: "Certification" },
    name: "Professional Data Analytics Certificate",
    org: { vi: "Chứng chỉ chuyên môn", en: "Professional certification" },
    date: { vi: "2024", en: "2024" },
    url: null,
  },
  {
    type: { vi: "Cuộc thi", en: "Competition" },
    name: { vi: "Top 5 khu vực miền Bắc — Hackathon 2025", en: "Top 5, Northern Region — Hackathon 2025" },
    org: { vi: "Cuộc thi công nghệ", en: "Technology competition" },
    date: { vi: "2025", en: "2025" },
    url: null,
  },
  {
    type: { vi: "Cuộc thi", en: "Competition" },
    name: { vi: "Giải \"Giải pháp công nghệ triển vọng\" — Hackathon 2023", en: "\"Promising Tech Solution\" Award — Hackathon 2023" },
    org: { vi: "Cuộc thi công nghệ", en: "Technology competition" },
    date: { vi: "2023", en: "2023" },
    url: null,
  },
];

/** Writing / research / learning. */
export const articles = [
  {
    category: { vi: "Tài liệu tự học · SQL", en: "Self-study · SQL" },
    title: "SQL for Data Analytics",
    desc: {
      vi: "Biên soạn ví dụ SQL thực hành cho analyst: xử lý NULL, non-equi join, self-join.",
      en: "A collection of hands-on SQL examples for analysts: handling NULLs, non-equi joins, self-joins.",
    },
    href: null,
    cta: { vi: "Tài liệu tự học", en: "Self-study material" },
    thumbLabel: "SQL",
  },
  {
    category: { vi: "Research & Educational", en: "Research & educational" },
    title: "Power BI / Microsoft Fabric Demo",
    desc: {
      vi: "Demo phân tích ngành ngân hàng trên kiến trúc Direct Lake / PBIP, xây bằng AI agent theo hướng reviewable code.",
      en: "A banking-sector analytics demo on Direct Lake / PBIP architecture, built with an AI agent following a reviewable-code approach.",
    },
    href: null,
    cta: { vi: "Demo nghiên cứu", en: "Research demo" },
    thumbLabel: "Power BI",
  },
];

export const navLinks = [
  { key: "about", href: "/about.html", vi: "Giới thiệu", en: "About" },
  { key: "expertise", href: "/expertise.html", vi: "Chuyên môn", en: "Expertise" },
  { key: "projects", href: "/projects.html", vi: "Dự án", en: "Projects" },
  { key: "education", href: "/education.html", vi: "Học tập", en: "Education" },
  { key: "activities", href: "/activities.html", vi: "Hoạt động", en: "Activities" },
  { key: "achievements", href: "/achievements.html", vi: "Thành tích", en: "Achievements" },
  { key: "contact", href: "/contact.html", vi: "Liên hệ", en: "Contact" },
];
