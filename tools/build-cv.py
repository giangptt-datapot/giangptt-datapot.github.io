"""Build the downloadable CV (Vietnamese + English) as text PDFs.

Run from the repo root:
    uv run --with reportlab tools/build-cv.py [FONT_DIR]

FONT_DIR holds the Be Vietnam Pro TTF files (Regular, Medium, SemiBold, Bold,
Italic); it defaults to ~/.local/share/fonts/bevietnampro.
Edit the CV dictionary below, then re-run to refresh both PDFs.
"""
import os
import sys

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

FONT_DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser("~/.local/share/fonts/bevietnampro")
for weight in ("Regular", "Medium", "SemiBold", "Bold", "Italic"):
    pdfmetrics.registerFont(TTFont(f"BVP-{weight}", os.path.join(FONT_DIR, f"BeVietnamPro-{weight}.ttf")))

INK = HexColor("#1f2a37")
MUTED = HexColor("#56616f")
ACCENT = HexColor("#4b6650")
RULE = HexColor("#d5d9de")

EMAIL = "thuygiang0902.nb@gmail.com"
LINKEDIN = "linkedin.com/in/thuygiang0902"
SITE = "giangptt-datapot.github.io"

CV = {
    "vi": {
        "file": "assets/cv/CV-Pham-Thi-Thuy-Giang.pdf",
        "title": "Business Analyst",
        "location": "Hà Nội",
        "sections": {
            "summary": "Tóm tắt",
            "experience": "Kinh nghiệm",
            "projects": "Đồ án cho doanh nghiệp thật",
            "education": "Học vấn",
            "skills": "Kỹ năng",
            "awards": "Chứng chỉ & giải thưởng",
            "activities": "Hoạt động",
        },
        "summary": (
            "Business Analyst làm chủ nền tảng vận hành của Datapot: khảo sát quy trình, viết yêu cầu, chuẩn bị phương án "
            "để lãnh đạo quyết định, điều phối AI agent triển khai và tự kiểm tra bằng UAT theo vai trò trước mỗi đợt release. "
            "Nền tảng mình phụ trách đã thay hệ thống Power Apps cũ của trung tâm."
        ),
        "experience": [
            {
                "head": "Datapot — Business Analyst · Product owner nền tảng vận hành",
                "time": "02/2026 – hiện tại",
                "bullets": [
                    "Làm chủ phạm vi nền tảng vận hành mới thay cho Power Apps (lớp học, cổng giảng viên và học viên, CRM, đơn hàng – tài chính); phối hợp tech lead, QA, dev theo từng giai đoạn.",
                    "Triển khai bằng cách điều phối AI agent, kiểm soát qua tiêu chí nghiệm thu viết trước, test tự động và rà soát chéo, UAT theo vai trò, đối chiếu với bản đang chạy.",
                    "Điểm danh lớp online phải ghi tay — đặc tả và triển khai đồng bộ điểm danh từ Microsoft Teams; gom điểm danh và bài tập về một lưới học viên × buổi để giảng viên chỉ cần xác nhận.",
                    "Học viên phải hỏi điều phối để biết tiến độ — Learner Portal: lịch học, điểm danh, bài tập và điều kiện Đạt.",
                    "Một người có nhiều hồ sơ làm lệch dữ liệu — rà soát mọi nơi dùng hồ sơ người và đưa ra luồng gộp hồ sơ an toàn.",
                    "Quyền trên giao diện lệch với quy tắc nghiệp vụ — UAT theo từng vai trò (kinh doanh, marketing, điều phối, kế toán, giảng viên), theo từng điểm lệch tới khi sửa xong.",
                    "Website tuyển sinh (từ 06/2026): tách khỏi hệ thống nội bộ, chuẩn hoá chuyển hướng từ CMS cũ, để đội nội dung tự dựng landing page và form.",
                    "Chuẩn bị phương án và đánh đổi để lãnh đạo chốt các quy tắc nghiệp vụ; chủ trì các đợt release lên production.",
                ],
            },
            {
                "head": "Datapot — Business Analyst",
                "time": "07/2025 – 02/2026",
                "bullets": [
                    "Khảo sát quy trình vận hành của điều phối, giảng viên, kinh doanh và kế toán khi hệ thống còn chạy trên Power Apps.",
                    "Viết yêu cầu, luồng xử lý và tiêu chí nghiệm thu; chạy kiểm thử và UAT với người dùng.",
                ],
            },
        ],
        "projects": [
            {
                "head": "Hệ thống ERP cho công ty thời trang HX — Business Analyst, Data Analyst",
                "time": "01/2025 – 06/2025",
                "bullets": [
                    "Khảo sát yêu cầu từ các phòng Kế toán, Bán hàng, Kho vận; phân tích quy trình hiện tại và đề xuất cải tiến cho phân hệ Tài chính – Sản phẩm.",
                    "Chuyển dữ liệu (ETL) từ hệ thống cũ sang hệ thống mới; dựng báo cáo Power BI hỗ trợ ra quyết định.",
                ],
            },
            {
                "head": "Hệ thống quản trị và phân tích tài chính cho tập đoàn X — Business Analyst, Data Analyst",
                "time": "09/2024 – 01/2025",
                "bullets": [
                    "Phân tích quy trình tài chính và xây hệ thống phân tích dữ liệu tập trung cho 5 công ty thành viên (SQL Server, Power BI).",
                    "Đề xuất bộ chỉ số đánh giá hiệu quả tài chính (KPI) và thiết kế mô hình dữ liệu.",
                ],
            },
        ],
        "education": {
            "head": "Đại học Bách khoa Hà Nội — Khoa Toán Tin · Hệ thống thông tin quản lý",
            "time": "09/2021 – 07/2025",
            "bullets": [
                "CPA 3.66/4.0.",
                "Giấy khen của Giám đốc Đại học cho sinh viên có nhiều đóng góp tích cực (2021–2022, 2022–2023); Sinh viên 5 tốt cấp Đại học (2022–2023).",
            ],
        },
        "skills": [
            ("Phân tích nghiệp vụ", "khảo sát, BRD/FRD, use case, sơ đồ quy trình, tiêu chí nghiệm thu, UAT theo vai trò"),
            ("Sản phẩm & vận hành", "ưu tiên backlog, chốt phạm vi release, phân quyền theo vai trò (RBAC), quy trình vận hành đào tạo"),
            ("Dữ liệu", "SQL, Power BI / Microsoft Fabric, Python (pandas), ETL và đối soát dữ liệu"),
            ("Kỹ thuật", "điều phối AI agent, đọc hiểu Next.js / TypeScript, PostgreSQL, Microsoft Graph & Teams, Power Apps, Git / GitHub"),
        ],
        "awards": [
            "Google Data Analytics Certificate — Google (2024)",
            "Top 5 khu vực miền Bắc — GDGoC Hackathon Vietnam 2025",
            "Giải “Giải pháp công nghệ triển vọng” — SheCodes Hackathon 2023",
        ],
        "activities": [
            "Trưởng mảng Truyền thông, Tổ Hỗ trợ triển khai Hệ thống iCTSV — ĐH Bách khoa Hà Nội (2021 – 2023): lập kế hoạch truyền thông, viết bài và quản lý fanpage iCTSV (hơn 50.000 người theo dõi).",
        ],
    },
    "en": {
        "file": "assets/cv/CV-Pham-Thi-Thuy-Giang-EN.pdf",
        "title": "Business Analyst",
        "location": "Hanoi, Vietnam",
        "sections": {
            "summary": "Summary",
            "experience": "Experience",
            "projects": "University projects for real businesses",
            "education": "Education",
            "skills": "Skills",
            "awards": "Certificates & awards",
            "activities": "Activities",
        },
        "summary": (
            "Business Analyst who owns Datapot's operations platform: surveying processes, writing requirements, preparing "
            "options for leadership decisions, directing AI agents that implement the work, and verifying it myself with "
            "role-based UAT before each release. The platform I own replaced the center's former Power Apps system."
        ),
        "experience": [
            {
                "head": "Datapot — Business Analyst · Product owner, operations platform",
                "time": "Feb 2026 – present",
                "bullets": [
                    "Own the scope of the new operations platform that replaced Power Apps (classes, trainer and learner portals, CRM, orders and finance); work with a tech lead, QA, and developers by stage.",
                    "Deliver by directing AI agents, controlled through acceptance criteria written first, automated tests and cross-review, role-based UAT, and comparison with production.",
                    "Online-class attendance was recorded by hand — specified and implemented attendance sync from Microsoft Teams, with one learner × session grid that trainers only confirm.",
                    "Learners had to ask coordinators about progress — Learner Portal: schedule, attendance, assignments, and the pass rule.",
                    "One person with several profiles corrupted data — audited every place a person profile is used and delivered a safe profile-merge flow.",
                    "On-screen permissions drifted from business rules — role-by-role UAT (sales, marketing, coordination, accounting, trainers), following each gap to a fix.",
                    "Admissions website (since Jun 2026): separated it from the internal system, standardized legacy-CMS redirects, and let the content team build landing pages and forms.",
                    "Prepare options and trade-offs for leadership to settle business rules; lead production releases.",
                ],
            },
            {
                "head": "Datapot — Business Analyst",
                "time": "Jul 2025 – Feb 2026",
                "bullets": [
                    "Surveyed how coordinators, trainers, sales, and accounting worked while the system still ran on Power Apps.",
                    "Wrote requirements, flows, and acceptance criteria; ran testing and UAT with users.",
                ],
            },
        ],
        "projects": [
            {
                "head": "ERP system for fashion company HX — Business Analyst, Data Analyst",
                "time": "Jan 2025 – Jun 2025",
                "bullets": [
                    "Gathered requirements from Accounting, Sales, and Warehouse; analyzed current processes and proposed improvements for the Finance – Product modules.",
                    "Migrated data (ETL) from the old system to the new one; built Power BI reports to support decisions.",
                ],
            },
            {
                "head": "Financial management & analytics system for Group X — Business Analyst, Data Analyst",
                "time": "Sep 2024 – Jan 2025",
                "bullets": [
                    "Analyzed financial processes and built a centralized analytics system for 5 member companies (SQL Server, Power BI).",
                    "Proposed a set of financial KPIs and designed the data model.",
                ],
            },
        ],
        "education": {
            "head": "Hanoi University of Science and Technology (HUST) — Management Information Systems",
            "time": "Sep 2021 – Jul 2025",
            "bullets": [
                "CPA 3.66/4.0.",
                "Faculty of Mathematics and Informatics. University President's merit certificate (2021–2022, 2022–2023); “Student of Five Merits” title (2022–2023).",
            ],
        },
        "skills": [
            ("Business analysis", "discovery, BRD/FRD, use cases, process diagrams, acceptance criteria, role-based UAT"),
            ("Product & operations", "backlog priorities, release scope, role-based permissions (RBAC), training operations"),
            ("Data", "SQL, Power BI / Microsoft Fabric, Python (pandas), ETL and data reconciliation"),
            ("Technical", "directing AI agents, working knowledge of Next.js / TypeScript, PostgreSQL, Microsoft Graph & Teams, Power Apps, Git / GitHub"),
        ],
        "awards": [
            "Google Data Analytics Certificate — Google (2024)",
            "Top 5, Northern Region — GDGoC Hackathon Vietnam 2025",
            "“Promising Tech Solution” Award — SheCodes Hackathon 2023",
        ],
        "activities": [
            "Head of Communications, iCTSV student-system rollout support team — HUST (2021 – 2023): planned communications, wrote content, and managed the iCTSV fanpage (50,000+ followers).",
        ],
    },
}

S = {
    "name": ParagraphStyle("name", fontName="BVP-Bold", fontSize=20, leading=24, textColor=INK),
    "title": ParagraphStyle("title", fontName="BVP-Medium", fontSize=11, leading=15, textColor=ACCENT),
    "contact": ParagraphStyle("contact", fontName="BVP-Regular", fontSize=8.6, leading=12, textColor=MUTED),
    "section": ParagraphStyle("section", fontName="BVP-SemiBold", fontSize=9.4, leading=12, textColor=ACCENT, spaceBefore=5.5),
    "body": ParagraphStyle("body", fontName="BVP-Regular", fontSize=8.5, leading=11.6, textColor=INK, alignment=TA_LEFT),
    "head": ParagraphStyle("head", fontName="BVP-SemiBold", fontSize=9, leading=12.4, textColor=INK),
    "time": ParagraphStyle("time", fontName="BVP-Regular", fontSize=8.4, leading=12.4, textColor=MUTED, alignment=2),
    "bullet": ParagraphStyle("bullet", fontName="BVP-Regular", fontSize=8.4, leading=11.3, textColor=INK, leftIndent=9, bulletIndent=0, spaceBefore=1),
}


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def section(title):
    return [
        Paragraph(title.upper(), S["section"]),
        HRFlowable(width="100%", thickness=0.6, color=RULE, spaceBefore=1.5, spaceAfter=3.5),
    ]


def entry(item, width):
    head = Table(
        [[Paragraph(esc(item["head"]), S["head"]), Paragraph(esc(item["time"]), S["time"])]],
        colWidths=[width - 12 - 34 * mm, 34 * mm],
    )
    head.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0), ("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)]))
    out = [head]
    out += [Paragraph(esc(b), S["bullet"], bulletText="•") for b in item["bullets"]]
    out.append(Spacer(1, 2.5))
    return out


def build(lang):
    cv = CV[lang]
    doc = SimpleDocTemplate(
        cv["file"], pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=11 * mm, bottomMargin=9 * mm,
        title=f"CV — Phạm Thị Thùy Giang ({lang.upper()})", author="Phạm Thị Thùy Giang", subject=cv["title"],
    )
    width = A4[0] - 32 * mm
    sec = cv["sections"]
    flow = [
        Paragraph("Phạm Thị Thùy Giang", S["name"]),
        Paragraph(cv["title"] + " · Datapot", S["title"]),
        Spacer(1, 2),
        Paragraph(
            f'{cv["location"]}  ·  <a href="mailto:{EMAIL}">{EMAIL}</a>  ·  <a href="https://{LINKEDIN}">{LINKEDIN}</a>  ·  <a href="https://{SITE}/">{SITE}</a>',
            S["contact"],
        ),
    ]
    flow += section(sec["summary"]) + [Paragraph(esc(cv["summary"]), S["body"])]
    flow += section(sec["experience"])
    for item in cv["experience"]:
        flow += entry(item, width)
    flow += section(sec["projects"])
    for item in cv["projects"]:
        flow += entry(item, width)
    flow += section(sec["education"]) + entry(cv["education"], width)
    flow += section(sec["skills"])
    flow += [Paragraph(f'<font name="BVP-SemiBold">{esc(k)}:</font> {esc(v)}', S["bullet"], bulletText="•") for k, v in cv["skills"]]
    flow += section(sec["awards"])
    flow += [Paragraph(esc(a), S["bullet"], bulletText="•") for a in cv["awards"]]
    flow += section(sec["activities"])
    flow += [Paragraph(esc(a), S["bullet"], bulletText="•") for a in cv["activities"]]
    doc.build(flow)
    return cv["file"], doc.page


for language in ("vi", "en"):
    path, pages = build(language)
    print(f"{path}: {pages} page(s)")
