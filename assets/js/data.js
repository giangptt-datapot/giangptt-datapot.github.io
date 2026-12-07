/**
 * Site content. Edit this file to update text across the site —
 * components read from here instead of hard-coded markup.
 * Every translatable field is { vi, en }.
 */

export const profile = {
  name: "Phạm Thị Thùy Giang",
  initials: "TG",
  role: { vi: "Business Analyst", en: "Business Analyst" },
  company: "Datapot",
  email: "thuygiang0902.nb@gmail.com",
  linkedin: "https://linkedin.com/in/thuygiang0902",
  github: "https://github.com/giangptt-datapot",
  cvUrl: { vi: "/assets/cv/CV-Pham-Thi-Thuy-Giang.pdf", en: "/assets/cv/CV-Pham-Thi-Thuy-Giang-EN.pdf" },
};

export const journey = [
  {
    time: { vi: "09/2021 – 07/2025", en: "Sep 2021 – Jul 2025" },
    title: {
      vi: "Hệ thống thông tin quản lý · Khoa Toán Tin, Đại học Bách khoa Hà Nội",
      en: "Management Information Systems · Faculty of Mathematics and Informatics, Hanoi University of Science and Technology",
    },
    desc: {
      vi: "CPA 3.66/4.0. Trưởng mảng Truyền thông của Tổ Hỗ trợ triển khai Hệ thống iCTSV (2021 – 2023).",
      en: "CPA 3.66/4.0. Head of Communications for the iCTSV student-system rollout support team (2021 – 2023).",
    },
  },
  {
    time: { vi: "09/2024 – 06/2025", en: "Sep 2024 – Jun 2025" },
    title: { vi: "Business Analyst / Data Analyst — đồ án cho doanh nghiệp thật", en: "Business Analyst / Data Analyst — university projects for real businesses" },
    desc: {
      vi: "Hai đồ án làm ra sản phẩm cho doanh nghiệp thật: hệ thống ERP cho một công ty thời trang và hệ thống phân tích tài chính cho một tập đoàn gồm 5 công ty thành viên.",
      en: "Two university projects that delivered working products to real businesses: an ERP system for a fashion company and a financial analytics system for a group of 5 member companies.",
    },
  },
  {
    time: { vi: "07/2025 – 02/2026", en: "Jul 2025 – Feb 2026" },
    title: { vi: "Business Analyst · Datapot", en: "Business Analyst · Datapot" },
    desc: {
      vi: "Khảo sát quy trình vận hành của trung tâm đào tạo, viết yêu cầu và kiểm thử/UAT cho hệ thống vận hành khi đó chạy trên Power Apps.",
      en: "Surveyed the training center's operating processes, wrote requirements, and ran testing/UAT for the operations system, which then ran on Power Apps.",
    },
  },
  {
    time: { vi: "02/2026 – hiện tại", en: "Feb 2026 – present" },
    title: { vi: "Business Analyst · Product owner nền tảng vận hành · Datapot", en: "Business Analyst · Product owner, operations platform · Datapot" },
    desc: {
      vi: "Làm chủ phạm vi nền tảng vận hành mới thay cho hệ thống Power Apps: từ yêu cầu, thiết kế quy trình, điều phối AI agent triển khai đến UAT, release và phản hồi sau production. Từ 06/2026 phụ trách thêm website tuyển sinh.",
      en: "Own the scope of the new operations platform that replaced the Power Apps system: requirements, process design, delivery with AI agents, UAT, release, and production feedback. Since Jun 2026 also responsible for the admissions website.",
    },
  },
];

export const expertise = [
  {
    title: { vi: "Business Analysis", en: "Business Analysis" },
    desc: {
      vi: "Làm rõ những vấn đề nghiệp vụ còn mơ hồ, chuyển thành phạm vi, luồng xử lý và tiêu chí nghiệm thu mà một đội có thể triển khai ngay.",
      en: "Turning ambiguous business problems into scope, flows, and acceptance criteria a team can build against right away.",
    },
    items: [
      { vi: "Khảo sát: phỏng vấn, quan sát lúc làm việc, đọc dữ liệu và hệ thống cũ, họp nhiều bộ phận", en: "Discovery: interviews, on-the-job observation, reading data and legacy systems, cross-team workshops" },
      { vi: "Đặc tả yêu cầu (BRD/FRD, use case, sơ đồ quy trình)", en: "Requirements (BRD/FRD, use cases, process diagrams)" },
      { vi: "Tiêu chí nghiệm thu theo vai trò và trạng thái", en: "Acceptance criteria by role and state" },
      { vi: "UAT theo từng vai trò, kiểm thử end-to-end", en: "Role-by-role UAT and end-to-end testing" },
    ],
    evidence: {
      vi: "Đã dùng ở: nền tảng vận hành Datapot (cả giai đoạn Power Apps và nền tảng mới), đồ án ERP.",
      en: "Used in: Datapot's operations platform (both the Power Apps period and the new platform), the ERP project.",
    },
  },
  {
    title: { vi: "Product & Operations", en: "Product & Operations" },
    desc: {
      vi: "Làm chủ phạm vi một sản phẩm vận hành: nối nhu cầu thật của người vận hành với thứ tự ưu tiên, quyết định và release.",
      en: "Owning the scope of an operations product: connecting real operator needs to priorities, decisions, and releases.",
    },
    items: [
      { vi: "Ưu tiên backlog, chốt phạm vi và chủ trì các đợt release", en: "Backlog priorities, release scope, and leading releases" },
      { vi: "Chuẩn bị phương án và đánh đổi để lãnh đạo ra quyết định", en: "Preparing options and trade-offs for leadership decisions" },
      { vi: "Phân quyền theo vai trò (RBAC)", en: "Role-based permissions (RBAC)" },
      { vi: "Quy trình vận hành đào tạo: lịch học, điểm danh, bài tập, chứng nhận", en: "Training operations: scheduling, attendance, assignments, certificates" },
    ],
    evidence: {
      vi: "Đã dùng ở: nền tảng vận hành và website tuyển sinh Datapot.",
      en: "Used in: Datapot's operations platform and admissions website.",
    },
  },
  {
    title: { vi: "Data & BI", en: "Data & BI" },
    desc: {
      vi: "Dùng dữ liệu để kiểm tra chất lượng, tìm điểm nghẽn vận hành và hỗ trợ quyết định — không dừng ở việc dựng báo cáo.",
      en: "Using data to check quality, surface operational bottlenecks, and support decisions — not just building reports.",
    },
    items: [
      { vi: "SQL cho phân tích dữ liệu", en: "SQL for data analysis" },
      { vi: "Power BI / Microsoft Fabric (Direct Lake, PBIP)", en: "Power BI / Microsoft Fabric (Direct Lake, PBIP)" },
      { vi: "Python (pandas) để làm sạch & xử lý dữ liệu", en: "Python (pandas) for data cleaning & processing" },
      { vi: "Đối soát và kiểm tra chất lượng dữ liệu khi chuyển đổi hệ thống", en: "Data reconciliation and quality checks during system migration" },
    ],
    evidence: {
      vi: "Đã dùng ở: đồ án phân tích tài chính cho tập đoàn X, đồ án ERP, dự án phân tích dữ liệu chứng khoán.",
      en: "Used in: the financial analytics project for Group X, the ERP project, the stock data analysis project.",
    },
  },
  {
    title: { vi: "Triển khai bằng AI agent", en: "Delivery with AI agents" },
    desc: {
      vi: "Đưa yêu cầu lên production bằng cách điều phối AI agent viết code, với nhiều lớp kiểm soát để kết quả đúng với nghiệp vụ.",
      en: "Taking requirements to production by directing AI agents that write the code, with layered checks so the result matches the business rules.",
    },
    items: [
      { vi: "Viết đặc tả và tiêu chí nghiệm thu trước khi giao việc", en: "Specs and acceptance criteria written before work is assigned" },
      { vi: "Test tự động và rà soát chéo cho mỗi thay đổi", en: "Automated tests and cross-review for every change" },
      { vi: "UAT theo vai trò trên môi trường thử", en: "Role-based UAT on a test environment" },
      { vi: "Đối chiếu bản mới với bản đang chạy trước mỗi đợt release", en: "Comparing the new build against production before each release" },
      { vi: "Đọc hiểu Next.js / TypeScript, PostgreSQL, Microsoft Graph; Git / GitHub", en: "Working knowledge of Next.js / TypeScript, PostgreSQL, Microsoft Graph; Git / GitHub" },
    ],
    evidence: {
      vi: "Đã dùng ở: nền tảng vận hành và website tuyển sinh Datapot (02/2026 – nay).",
      en: "Used in: Datapot's operations platform and admissions website (Feb 2026 – now).",
    },
  },
];

/**
 * Selected work — full case studies. `slug` maps to /projects/<slug>.html
 * for entries that have a dedicated detail page.
 */
export const projects = [
  {
    slug: "datapot-operations-platform",
    kicker: { vi: "Sản phẩm vận hành · Datapot", en: "Operations product · Datapot" },
    name: { vi: "Nền tảng vận hành cho trung tâm đào tạo", en: "Training-center operations platform" },
    company: "Datapot",
    time: { vi: "07/2025 – hiện tại", en: "Jul 2025 – present" },
    role: { vi: "Business Analyst · Product owner · Triển khai", en: "Business Analyst · Product owner · Implementation" },
    summary: {
      vi: "Nền tảng thay cho hệ thống Power Apps của trung tâm: lớp học, cổng giảng viên và học viên, CRM, đơn hàng – tài chính và quản trị nội dung trên một hệ thống.",
      en: "The platform that replaced the center's Power Apps system: classes, trainer and learner portals, CRM, orders and finance, and content management in one system.",
    },
    problem: {
      vi: "Vận hành đào tạo chạy trên Power Apps cùng bảng tính và thao tác thủ công: điểm danh ghi tay, dữ liệu học viên – lớp – đơn hàng nằm rải rác, mỗi bộ phận nhìn một phần và phải đối soát lại với nhau.",
      en: "Training operations ran on Power Apps plus spreadsheets and manual steps: attendance was recorded by hand, learner, class, and order data lived in separate places, and each team saw only part of the picture and had to reconcile with the others.",
    },
    myRole: {
      vi: "Mình làm chủ phạm vi hệ thống: khảo sát và viết yêu cầu từ giai đoạn Power Apps, thiết kế quy trình và phân quyền cho nền tảng mới, điều phối AI agent triển khai, chạy UAT theo vai trò và chủ trì release. Tech lead, QA và dev tham gia theo từng giai đoạn; quyết định về chính sách do lãnh đạo chốt trên phương án mình chuẩn bị.",
      en: "I own the system's scope: surveying and writing requirements since the Power Apps period, designing processes and permissions for the new platform, directing AI agents that implement the work, running role-based UAT, and leading releases. A tech lead, QA, and developers join at different stages; policy decisions are made by leadership on the options I prepare.",
    },
    whatIDid: [
      { vi: "Điểm danh lớp online phải ghi tay → đặc tả và triển khai đồng bộ điểm danh từ buổi họp Microsoft Teams; gom điểm danh và bài tập về một lưới học viên × buổi để giảng viên chỉ cần xác nhận.", en: "Online-class attendance was recorded by hand → specified and implemented attendance sync from Microsoft Teams meetings; brought attendance and assignments into one learner × session grid that trainers only need to confirm." },
      { vi: "Học viên phải hỏi điều phối để biết tiến độ → Learner Portal: lịch học, điểm danh, bài tập và điều kiện Đạt để học viên tự theo dõi.", en: "Learners had to ask coordinators about their progress → Learner Portal: schedule, attendance, assignments, and the pass rule, so learners can track it themselves." },
      { vi: "Một người có nhiều hồ sơ làm lệch lịch sử học và tài khoản → rà soát mọi nơi dùng hồ sơ và đưa ra luồng gộp hồ sơ an toàn.", en: "One person with several profiles broke learning history and accounts → audited every place a profile is used and delivered a safe profile-merge flow." },
      { vi: "Quyền trên giao diện lệch với quy tắc nghiệp vụ → UAT theo từng vai trò (kinh doanh, marketing, điều phối, kế toán, giảng viên…), ghi nhận và xử lý các điểm lệch.", en: "On-screen permissions drifted from business rules → role-by-role UAT (sales, marketing, coordination, accounting, trainers…), logging and resolving the gaps." },
      { vi: "Chứng nhận khó chia sẻ và không thu hồi được → thiết kế luồng chứng nhận mới: mỗi chứng nhận có trang riêng, học viên chủ động chia sẻ, bộ phận vận hành thu hồi khi cần.", en: "Certificates were hard to share and could not be revoked → designed the new certificate flow: each certificate has its own page, learners choose to share it, and operations can revoke it." },
      { vi: "Quy tắc CRM và đơn hàng chưa rõ (nguồn lead, chuyển lead, báo giá – giảm giá) → làm rõ với các bộ phận và đưa vào hệ thống.", en: "Unclear CRM and order rules (lead source, lead reassignment, quotes and discounts) → clarified them with each team and built them into the system." },
      { vi: "Mỗi bản mới lên production cần an toàn → chuẩn bị, chủ trì các đợt release và theo dõi phản hồi sau đó.", en: "Every production release has to be safe → prepared and led releases and followed up on feedback afterwards." },
    ],
    outcome: {
      vi: "Trung tâm vận hành lớp học, học viên, giảng viên, CRM và đơn hàng trên một nền tảng thay cho Power Apps và bảng tính; điểm danh lớp online được ghi nhận tự động từ Teams và học viên tự xem được tiến độ của mình.",
      en: "The center now runs classes, learners, trainers, CRM, and orders on one platform instead of Power Apps and spreadsheets; online-class attendance is captured automatically from Teams and learners can see their own progress.",
    },
    hasDetailPage: true,
  },
  {
    slug: "datapot-website-cms",
    kicker: { vi: "Website công khai · Datapot", en: "Public website · Datapot" },
    name: { vi: "Website tuyển sinh & quản trị nội dung", en: "Admissions website & content management" },
    company: "Datapot",
    time: { vi: "06/2026 – hiện tại", en: "Jun 2026 – present" },
    role: { vi: "Business Analyst · Triển khai · Release", en: "Business Analyst · Implementation · Release" },
    summary: {
      vi: "Website tuyển sinh và nội dung công khai của Datapot, tách khỏi hệ thống vận hành nội bộ và chuyển từ CMS cũ sang nền tảng mới.",
      en: "Datapot's public admissions and content website, separated from the internal operations system and moved from a legacy CMS to a new platform.",
    },
    problem: {
      vi: "Website tuyển sinh chạy trên CMS cũ và gắn với hệ thống nội bộ: đội nội dung phụ thuộc kỹ sư để ra landing page, link cũ có nguy cơ hỏng khi chuyển nền tảng, và học viên không chọn được hình thức học khi thanh toán.",
      en: "The admissions website ran on a legacy CMS tied to the internal system: the content team depended on engineers for landing pages, old links risked breaking in the move, and learners could not choose a study mode at checkout.",
    },
    myRole: {
      vi: "Phân tích phạm vi chuyển đổi, viết yêu cầu cho các luồng nội dung, chuyển hướng link và thanh toán; điều phối AI agent triển khai và chủ trì các đợt release.",
      en: "Analyzed the migration scope, wrote requirements for the content, redirect, and checkout flows; delivered the work with AI agents and led the releases.",
    },
    whatIDid: [
      { vi: "Link cũ có nguy cơ hỏng → chuẩn hoá toàn bộ chuyển hướng từ CMS cũ để người dùng và công cụ tìm kiếm vẫn tới đúng trang.", en: "Old links risked breaking → standardized every redirect from the legacy CMS so users and search engines still land on the right page." },
      { vi: "Đội nội dung phụ thuộc kỹ sư → landing page và form đăng ký dựng ngay trong CMS, không cần kỹ sư cho từng chiến dịch.", en: "The content team depended on engineers → landing pages and sign-up forms are built in the CMS, with no engineer needed per campaign." },
      { vi: "Thông tin khóa học lệch giữa website và vận hành → trang khóa học lấy trực tiếp từ dữ liệu sản phẩm trong CMS.", en: "Course details drifted between the website and operations → course pages read directly from the product data in the CMS." },
      { vi: "Học viên khóa Hybrid không chọn được hình thức học → thêm bước chọn Online/Offline ngay tại thanh toán.", en: "Hybrid-course learners could not choose a study mode → added an Online/Offline choice at checkout." },
      { vi: "Chủ trì các đợt đưa bản mới lên production và theo dõi sau go-live.", en: "Led production releases and post-go-live follow-up." },
    ],
    outcome: {
      vi: "Website tuyển sinh vận hành độc lập với hệ thống nội bộ; đội nội dung tự quản lý landing page và form; link cũ tiếp tục hoạt động sau khi chuyển nền tảng.",
      en: "The admissions website runs independently of the internal system; the content team manages landing pages and forms on its own; old links keep working after the move.",
    },
    hasDetailPage: true,
  },
  {
    slug: null,
    kicker: { vi: "Đồ án · ERP · Bán lẻ", en: "University project · ERP · Retail" },
    name: { vi: "Hệ thống ERP cho doanh nghiệp thời trang", en: "ERP system for a fashion retail business" },
    company: { vi: "Công ty thời trang HX", en: "Fashion company HX" },
    time: { vi: "01/2025 – 06/2025", en: "Jan 2025 – Jun 2025" },
    role: { vi: "Business Analyst, Data Analyst · Đồ án", en: "Business Analyst, Data Analyst · University project" },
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
    hasDetailPage: false,
  },
  {
    slug: null,
    kicker: { vi: "Đồ án · Data & BI · Tài chính", en: "University project · Data & BI · Finance" },
    name: { vi: "Hệ thống quản trị và phân tích tài chính đa đơn vị", en: "Multi-entity financial management & analytics system" },
    company: { vi: "Tập đoàn X · 5 công ty thành viên", en: "Group X · 5 member companies" },
    time: { vi: "09/2024 – 01/2025", en: "Sep 2024 – Jan 2025" },
    role: { vi: "Business Analyst, Data Analyst · Đồ án", en: "Business Analyst, Data Analyst · University project" },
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
    cta: { vi: "Bài tập phân tích", en: "Analysis exercise" },
  },
  {
    kicker: { vi: "Dự án cá nhân · Data Analyst", en: "Personal project · Data Analyst" },
    name: { vi: "Phân tích dữ liệu chứng khoán", en: "Stock data analysis" },
    desc: {
      vi: "Thu thập dữ liệu giá cổ phiếu từ các API mở (SSI, TCBS, VNDIRECT), làm sạch bằng Python (pandas) và trực quan hóa bằng Power BI để đánh giá định kỳ (giá trị hợp lý, tăng trưởng, P/E...), hỗ trợ quyết định mua/bán cho danh mục cá nhân.",
      en: "Collected stock price data from public APIs (SSI, TCBS, VNDIRECT), cleaned it with Python (pandas), and visualized it in Power BI for periodic evaluation (fair value, growth, P/E...) to support personal-portfolio buy/sell decisions.",
    },
    href: null,
    cta: { vi: "01/2024 – 07/2024", en: "Jan 2024 – Jul 2024" },
  },
];

export const education = {
  university: { vi: "Đại học Bách khoa Hà Nội · Khoa Toán Tin", en: "Hanoi University of Science and Technology · Faculty of Mathematics and Informatics" },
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
      title: { vi: "Giấy khen của Giám đốc Đại học", en: "Merit certificate from the University President" },
      desc: {
        vi: "Dành cho sinh viên có nhiều đóng góp tích cực — năm học 2021–2022 và 2022–2023.",
        en: "Awarded for active positive contributions — academic years 2021–2022 and 2022–2023.",
      },
    },
    {
      title: { vi: "Sinh viên 5 tốt cấp Đại học", en: "\"Student of Five Merits\" title, university level" },
      desc: { vi: "Năm học 2022–2023.", en: "Academic year 2022–2023." },
    },
  ],
};

/** University & community activities. */
export const activities = [
  {
    org: { vi: "Tổ Hỗ trợ triển khai Hệ thống iCTSV · ĐH Bách khoa Hà Nội", en: "iCTSV student-system rollout support team · HUST" },
    category: { vi: "Lãnh đạo", en: "Leadership" },
    role: { vi: "Trưởng mảng Truyền thông", en: "Head of Communications" },
    time: { vi: "2021 – 2023", en: "2021 – 2023" },
    description: {
      vi: "Tham gia Tổ Hỗ trợ triển khai Hệ thống iCTSV — hệ thống công tác sinh viên của trường — và phụ trách mảng truyền thông.",
      en: "Joined the support team rolling out iCTSV, the university's student-affairs system, and ran its communications.",
    },
    contribution: {
      vi: "Xây dựng kế hoạch truyền thông, viết bài và quản lý fanpage iCTSV; hỗ trợ các sự kiện, hoạt động của Ban Công tác Sinh viên.",
      en: "Built the communications plan, wrote content, and managed the iCTSV fanpage; supported Student Affairs events and activities.",
    },
    result: {
      vi: "Fanpage iCTSV có hơn 50.000 người theo dõi.",
      en: "The iCTSV fanpage has more than 50,000 followers.",
    },
  },
];

export const activitiesNote = {
  vi: "Hoạt động ngoài giờ học trong thời gian ở Đại học Bách khoa Hà Nội.",
  en: "Extracurricular work during my time at Hanoi University of Science and Technology.",
};

/** Achievements & certifications. */
export const achievements = [
  {
    type: { vi: "Chứng chỉ", en: "Certification" },
    name: "Google Data Analytics Certificate",
    org: "Google",
    date: { vi: "2024", en: "2024" },
    url: null,
  },
  {
    type: { vi: "Cuộc thi", en: "Competition" },
    name: { vi: "Top 5 khu vực miền Bắc", en: "Top 5, Northern Region" },
    org: "GDGoC Hackathon Vietnam 2025",
    date: { vi: "2025", en: "2025" },
    url: null,
  },
  {
    type: { vi: "Cuộc thi", en: "Competition" },
    name: { vi: "Giải \"Giải pháp công nghệ triển vọng\"", en: "\"Promising Tech Solution\" Award" },
    org: "SheCodes Hackathon 2023",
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
  { key: "background", href: "/background.html", vi: "Nền tảng", en: "Background" },
  { key: "contact", href: "/contact.html", vi: "Liên hệ", en: "Contact" },
];
