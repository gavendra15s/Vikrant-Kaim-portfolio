#!/usr/bin/env python3
"""Build the QuCIP-style (Google Sites) multi-page portfolio for Dr. Vikrant Kaim.
Reads publication cards from ../sections/publications.html so nothing is retyped.
Run: python3 generate.py
"""
import re, pathlib, html, json

ROOT = pathlib.Path(__file__).parent
SRC = ROOT.parent / "sections" / "publications.html"

# ---------- parse publications ----------
def parse_pubs():
    t = SRC.read_text()
    pubs = []  # (year, type, html_text, doi_url)
    parts = re.split(r'id="pubs-(\d{4})(?:-\d{4})?"', t)
    # parts: [pre, year, block, year, block, ...]
    for i in range(1, len(parts), 2):
        year, block = int(parts[i]), parts[i + 1]
        for seg in block.split('<div class="pub-card">')[1:]:
            txtm = re.search(r'<div class="pub-text">(.*?)</div>', seg, re.S)
            if not txtm: continue
            typm = re.search(r'pub-type-(journal|conference)', seg)
            doim = re.search(r'<a class="pub-doi" href="([^"]+)"', seg)
            badge = re.search(r'class="pub-year">(\d{4})<', seg)
            pubs.append((int(badge[1]) if badge else year, typm.group(1) if typm else "journal",
                         txtm.group(1).strip(), doim.group(1) if doim else None))
    return pubs

PUBS = parse_pubs()

def plain(h):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h)).strip()

def rel_pubs(keywords, n=6):
    out = [p for p in PUBS if any(k.lower() in plain(p[2]).lower() for k in keywords)]
    return out[:n]

def tidy(text):
    for bad, good in ((chr(8212), ", "), (chr(8211), "-")):
        text = text.replace(" " + bad + " ", good).replace(bad, good)
    return text


def pub_list(items):
    lis = []
    for (y, typ, txt, doi) in items:
        link = f' <a href="{doi}" target="_blank" rel="noopener">Link</a>' if doi else ''
        lis.append(f"<li>{tidy(txt)}{link}</li>")
    return "<ol class='pubs'>" + "\n".join(lis) + "</ol>"

# ---------- shared chrome ----------
NAV = [
    ("Home", "index.html", None),
    ("Research", "research.html", [
        ("Research Funding", "research-funding.html"),
        ("Facilities", "facilities.html"),
        ("Professional Services", "professional-services.html"),
        ("Invited Talks", "invited-talks.html"),
    ]),
    ("Publication", "publications.html", None),
    ("Teaching", "teaching.html", None),
    ("People", "people.html", [
        ("Group", "group.html"),
    ]),
    ("Gallery", "gallery.html", None),
]

def nav_html(active):
    items = []
    for label, href, kids in NAV:
        cls = " class='active'" if active == href else ""
        if kids:
            sub = "".join(f"<a href='{h}'>{t}</a>" for t, h in kids)
            items.append(f"<div class='navitem hasdrop'><a href='{href}'{cls}>{label}</a><button aria-label='{label} submenu' aria-expanded='false'></button><div class='dropdown'>{sub}</div></div>")
        else:
            items.append(f"<div class='navitem'><a href='{href}'{cls}>{label}</a></div>")
    return "\n".join(items)

FOOTER = """<footer class="site-footer">
<div class="footer-inner">
 <div class="footer-pi">
 <strong>Dr. Vikrant Kaim</strong><br>
 Assistant Professor<br>
 Room 323-D, Block-III,<br>CARE, IIT Delhi,<br>
 Hauz Khas, New Delhi - 110016<br>
 Email: <a href="mailto:vkaim@care.iitd.ac.in">vkaim@care.iitd.ac.in</a><br>
 Tel.: +91-11-2659-1983
 </div>
 <a href="https://care.iitd.ac.in/"><img src="assets/care.png" alt="Centre for Applied Research in Electronics, IIT Delhi"></a>
 </div>
 </footer>"""

def clean_dashes(text):
    return (text.replace(', ', ', ').replace(', ', ', ')
                .replace('-', '-').replace('-', '-')
                .replace(', ', ', ').replace(', ', ', ')
                .replace('-', '-').replace('-', '-'))


def page(title, active, body, banner=False):
    if banner:
        banner_html = '''<div class="banner home"><h1>Bio Electromagnetic Research Group</h1><p>Centre for Applied Research in Electronics (CARE), IIT Delhi</p></div>'''
    else:
        heading = re.search(r'<h1>(.*?)</h1>', body)[1]
        body = body.replace(f'<h1>{heading}</h1>', '', 1)
        theme = 'desk' if active == 'research.html' else ''
        banner_html = f'<div class="banner {theme}"><h1>{heading}</h1></div>'
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Dr. Vikrant Kaim, CARE, IIT Delhi</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="topbar">
<button id="menuBtn" aria-label="Menu" aria-controls="topnav" aria-expanded="false">&#9776;</button>
<a class="brand" href="index.html"><img src="assets/care.png" alt="CARE, IIT Delhi"><span>Bio Electromagnetic Research Group</span></a>
<nav class="topnav" id="topnav">{nav_html(active)}</nav>
<button id="searchBtn" aria-label="Search site"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><circle cx="10" cy="10" r="6"/><path d="M15 15L22 22"/></svg></button>
</header>
<dialog aria-label="Search site"><form method="dialog"><input type="search" placeholder="Search this site" aria-label="Search this site" autofocus><button type="button" aria-label="Close search">×</button></form><div id="results" aria-live="polite"></div></dialog>
{banner_html}
<main>
{body}
</main>
{FOOTER}
<script src="search-index.js"></script><script src="script.js"></script>
</body>
</html>"""

def wrap(*parts):
    return "<div class='content'>" + "\n".join(parts) + "</div>"

# ---------- content ----------
PI_SHORT = """<p>The Bio Electromagnetic Research Group is led by Dr. Vikrant Kaim. Dr. Kaim joined CARE, IIT Delhi as an Assistant Professor in December 2024. Before joining IIT Delhi, he served as an Assistant Professor in the Department of Electronics and Communication Engineering, Faculty of Technology, University of Delhi (Dec 2023-Dec 2024), and as a Postdoctoral Fellow at the University of Alberta, Canada (Jan-Dec 2023), working on microwave imaging systems and algorithms using synthetic aperture radar principles.</p>
<p>He received the Ph.D. degree in Electronics and Communication from Jawaharlal Nehru University (2017-2022), with a thesis on the <i>Design and Analysis of Implantable Antennas for Biomedical Applications</i>; the M.Tech. degree in Microwave Electronics from the University of Delhi (2016), with an internship at SAMEER, IIT Bombay; and the B.Tech. degree in Electronics and Communication from Bharati Vidyapeeth College of Engineering (2014).</p>
<p>His research interests include RF and microwave engineering, applied electromagnetics, and implantable, ingestible, and injectable biomedical devices for eye implants, brain implants, and wireless capsule endoscopy. He publishes in <i>IEEE Transactions on Biomedical Engineering</i>, <i>IEEE Transactions on Antennas and Propagation</i>, and <i>Scientific Reports</i> (Nature).</p>
<p>Dr. Kaim is a recipient of the INAE Young Associate &amp; Engineer Award (2025), the Young Faculty Incentive Fellowship, IIT Delhi (2024-2027), and held the CSIR Senior Research Fellowship (2019-2022).</p>"""

TOPICS = [
    ("Eye Implants", "assets/awards/tbme-cover-2024.jpg", "Journal cover, IEEE TBME, December 2024", "We design electrically small intraocular antenna systems for eye implants, supporting wireless power and data delivery for visual prostheses. Research includes on-lens transceivers, three-dimensional electrode modelling, and complete link validation in anatomical head and eye models.", ["retinal", "intraocular", "prosthes", "ganglion", "electrode"]),
    ("Brain Implants", "assets/teaching/body-model.jpg", "Anatomical human-body model for implant validation", "We develop implantable antenna and wireless telemetry systems for biomedical devices, with a focus on electromagnetic modelling in anatomical head and body models. Our work combines full-wave simulation, tissue phantoms, SAR and thermal analysis, and in-vitro, ex-vivo, and in-vivo validation.", ["brain", "head model", "implant", "tissue", "simulation", "modelling"]),
    ("Wireless Capsule Endoscopy", "assets/research/capsule.jpg", "Ingestible capsule endoscope", "We develop nanoscale integrated systems with conformal antennas for wireless capsule endoscopy, including dual-band ingestible antenna systems for multichannel biotelemetry communication and in-vivo temperature sensing.", ["capsule", "ingestible", "WCE"]),
]

def home():
    body = wrap(f'''<div class="home-intro">
<div><p class="eyebrow">A research group at CARE, IIT Delhi</p><h2 class="about">Engineering closer<br>to the human body.</h2></div>
<p class="home-statement">We design implantable, ingestible, and injectable biomedical devices that help us see, sense, and communicate inside the body.</p>
</div>
<a class="announcement-card" href="group.html#join"><span class="announcement-index">Open call · 2026</span><strong>We are looking for motivated PhD and Master’s students.</strong><span>Explore the group and apply ↗</span></a>
<section class="about-grid"><div><p class="welcome">Welcome to the Bio Electromagnetic Research Group.</p>
<p>We are part of the <a href="https://care.iitd.ac.in/Research/MW/Microwave.html">Microwave Group</a> at the Centre for Applied Research in Electronics (<a href="https://care.iitd.ac.in/">CARE</a>), <a href="https://iitd.ac.in/">IIT Delhi</a>.</p>
<p>Our work brings together applied electromagnetics, biomedical devices, and experimental validation. We ask practical questions: how can a camera transmit from a swallowable capsule? How can an implant in the eye receive power and data?</p>
<a class="text-link" href="research.html">See our research ↗</a></div><figure class="about-image"><img src="assets/campus.jpg" alt="IIT Delhi campus"><figcaption>Centre for Applied Research in Electronics, IIT Delhi</figcaption></figure></section>
<section class="focus-section"><div class="section-heading"><p class="eyebrow">Where we work</p><h2>Three routes into the body</h2></div><div class="focus-grid">
<a class="focus-card" href="research.html"><img src="assets/awards/tbme-cover-2024.jpg" alt="Eye implant research"><span>01 · Eye implants</span><strong>Restoring vision through tiny devices.</strong><b>Explore ↗</b></a>
<a class="focus-card" href="research.html"><img src="assets/teaching/body-model.jpg" alt="Brain implant modelling"><span>02 · Brain implants</span><strong>Modelling the body before building inside it.</strong><b>Explore ↗</b></a>
<a class="focus-card" href="research.html"><img src="assets/research/capsule.jpg" alt="Wireless capsule endoscopy"><span>03 · Capsule endoscopy</span><strong>Making a swallowable device communicate.</strong><b>Explore ↗</b></a>
</div></section>
<section class="home-pi"><div class="home-pi-image"><a href="pi.html"><img src="assets/vikrant_transparent.png" alt="Dr. Vikrant Kaim"></a><span>Principal Investigator</span></div><div class="home-pi-copy"><p class="eyebrow">People behind the work</p><h2>Dr. Vikrant Kaim</h2><p>Assistant Professor at CARE, IIT Delhi. His research spans applied electromagnetics and implantable, ingestible, and injectable biomedical devices.</p><p>He publishes in <i>IEEE Transactions on Biomedical Engineering</i>, <i>IEEE Transactions on Antennas and Propagation</i>, and <i>Scientific Reports</i>.</p><div class="home-pi-links"><a class="text-link" href="pi.html">Profile ↗</a><a class="text-link" href="assets/Vikrant-Kaim-CV.pdf">CV · Updated till <span data-current-month-year></span> ↗</a></div></div></section>''')
    return page("Home", "index.html", body, banner=True)

def topic_block(title, img, cap, desc, kw, include_refs=True):
    refs = f'''<div class="refs"><strong>Relevant Publications</strong>{pub_list(rel_pubs(kw))}</div>''' if include_refs else ""
    return f'''<section class="topic"><div><h2>{title}</h2><p>{desc}</p></div>
    <figure><img src="{img}" alt="{title}"><figcaption>{cap}</figcaption></figure>{refs}</section>'''

def research():
    intro = '<h1>Research</h1>'
    blocks = ''.join(topic_block(*t, include_refs=False) for t in TOPICS[:4])
    return page("Research", "research.html", wrap(intro + blocks))

FUNDING = [
    ("PI", "3D Electrode Characterization for Retinal Prosthesis",
     "Anusandhan National Research Foundation (ANRF), Govt. of India · Programme: Inclusivity Research Grant (IRG) · Status: Ongoing", "&nbsp;&#8377;70,93,680", "March 2026-March 2029"),
    ("PI", "Nanoscale Integrated Transceiver for Retinal Prosthesis",
     "University of Delhi (North Campus) · Programme: Faculty Research Programme Grant – IoE Scheme · Status: Terminated due to change of Institute", "&#8377;5,00,000", "Sept. 2024-Aug. 2025"),
]

def funding():
    lis = []
    for i, (role, title, agency, amt, dur) in enumerate(FUNDING, 1):
        lis.append(f"<li><strong>{title}</strong>, {role}<br>{agency}<br>Grant amount: {amt}<br>Duration: {dur}.</li>")
    body = wrap("<h1>Research Funding</h1><ol class='funding'>" + "".join(lis) + "</ol>")
    return page("Research Funding", "research.html", body)

def facilities():
    body = """<h1>Facilities</h1>
<section class='coming-soon' aria-labelledby='facilities-status'>
<div class='coming-soon-mark' aria-hidden='true'>+</div>
<p class='eyebrow'>Facilities</p>
<h2 id='facilities-status'>Facilities under development</h2>
<p>We are preparing this page with details of the laboratories, equipment, and measurement capabilities available to the group. Please check back soon for updates.</p>
</section>"""
    return page("Facilities", "research.html", wrap(body))

def services():
    body = wrap("""<h1>Professional Services</h1>
<section class="service-timeline" aria-label="Professional services timeline">
<div class="service-timeline-item"><span class="service-timeline-year">Current</span><div><h2>Centre Research Committee</h2><p>Member, CARE, IIT Delhi</p></div></div>
<div class="service-timeline-item"><span class="service-timeline-year">2025–26</span><div><h2>Centre Faculty Board</h2><p>Convener, CARE, IIT Delhi</p></div></div>
<div class="service-timeline-item"><span class="service-timeline-year">2025–26</span><div><h2>Institutional Committees</h2><p>Member, IITD Proctorial Committee, Recruitment Advisory Committee, and IITD Thrust Group. CARE representative, BAP Committee.</p></div></div>
<div class="service-timeline-item"><span class="service-timeline-year">2023–24</span><div><h2>University of Delhi</h2><p>Convener, Internal Assessment Monitoring Committee and Differently Abled Committee. Member of Internal Admission, Grievance &amp; Redressal, Anti-Ragging, Placement, and Disciplinary committees.</p></div></div>
</section>
<h2>Journal Reviewer</h2><ul>
<li>IEEE Transactions on Microwave Theory and Techniques</li><li>IEEE Transactions on Biomedical Engineering</li>
<li>IEEE Transactions on Antennas and Propagation</li><li>IEEE Antennas and Wireless Propagation Letters</li>
<li>IEEE Internet of Things Journal</li><li>IEEE Journal of Electromagnetics, RF and Microwaves in Medicine and Biology</li>
<li>IETE Journal of Research</li><li>Scientific Reports (Nature)</li></ul>
<h2>Memberships</h2><ul><li>IEEE Member</li><li>IEEE Young Professionals</li><li>IEEE AP-S &amp; MTT-S</li>
<li>Nomination Committee, IEEE RFIDC-APS Delhi</li></ul>""")
    return page("Professional Services", "research.html", body)

TALKS = [
    ("May 2026", "Selected Mentor, INAE Summer Internship, INAE Fellows/Young Associates"),
    ("May 2026", "Expert Talk, IEEE AP-S MGA Workshop: ASA 2026, NIT Srinagar-University of Kashmir"),
    ("May 2026", "Keynote, Analog VLSI &amp; RF Circuit Design, IIIT Dharwad"),
    ("May 2026", "Expert Talk, BioMed Apps 2026, Thapar Institute of Engineering and Technology, Patiala"),
    ("April 2026", "Expert Talk, Bioelectromagnetic Research and Applications, 3rd FDP, VIT-AP University"),
    ("Nov 2025", "Invited Talk, Wireless Biomedical Devices, Mathematical Lecture Series-27, SCIS, JNU"),
    ("April 2025", "Keynote, PCB to MMIC Design, Fabrication, and Testing, IEEE APS/CRFID Delhi Section, JNU"),
    ("April 2025", "Webinar, Biomedical Telemetry and Implantable Medical Devices, IEEE Student Branch Chapter, MNNIT Allahabad"),
]
def talks():
    t = "".join(f"<li>[{d}] {x}</li>" for d, x in TALKS)
    return page("Invited Talks", "research.html", wrap(f"<h1>Invited Talks</h1><ol>{t}</ol>"))

def publications():
    cards = []
    for y, typ, txt, doi in PUBS:
        link = f' <a class="publication-link" href="{doi}" target="_blank" rel="noopener">View publication ↗</a>' if doi else ''
        category = "Journal article" if typ == "journal" else "Conference paper"
        cards.append(f'''<article class="publication-card" data-publication-category="{typ}" data-publication-text="{html.escape(plain(txt), quote=True)}">
<div class="publication-meta"><span class="publication-type">{category}</span><span class="publication-year">{y}</span></div>
<h2>{txt.split('“', 1)[1].split('”', 1)[0] if '“' in txt and '”' in txt else plain(txt).split(',')[0]}</h2>
<p class="publication-authors">{txt.split('“', 1)[0].rstrip(', ') if '“' in txt else plain(txt)}</p>
<p class="publication-source">{plain(txt.split('”', 1)[1]) if '”' in txt else ''}</p>{link}
</article>''')
    patents = [
        ("CPW-Fed Conformal Space-Filling Antenna Based Ingestible Capsule Endoscope System", "V. Kaim, S. Modak, A. M. Zaidi, L. Matekovits", "U.S. Patent Application US20260018790A1 · filed 22 Sept. 2025", "2025"),
        ("Ultra-Miniaturized Circular Shaped Triple Band Microstrip Antenna System for Intraocular Retinal Prosthesis", "V. Kaim et al.", "Indian Patent No. 549033 · granted 29 Aug. 2024", "2024"),
        ("Textile Material Based Wideband MIMO Antenna", "H. Singh, B. K. Kanaujia, V. Kaim et al.", "Indian Patent No. 433031 · granted 29 May 2023", "2023"),
        ("Electrically Small Circularly Polarized UWB Intraocular Antenna System for Retinal Prosthesis", "V. Kaim et al.", "Indian Patent No. 430696 · granted 01 May 2023", "2023"),
    ]
    patent_cards = ''.join(f'''<article class="publication-card" data-publication-category="patent" data-publication-text="{html.escape(title + ' ' + authors + ' ' + detail, quote=True)}">
<div class="publication-meta"><span class="publication-type">Patent</span><span class="publication-year">{year}</span></div>
<h2>{title}</h2><p class="publication-authors">{authors}</p><p class="publication-source">{detail}</p>
</article>''' for title, authors, detail, year in patents)
    cards_html = ''.join(cards) + patent_cards
    body = wrap(f"""<h1>Publications</h1>
<div class="publication-intro"><div><p class="eyebrow">Research record</p><p>Complete list on <a href="https://scholar.google.com/citations?user=HlYIxF4AAAAJ&amp;hl=en&amp;oi=ao" target="_blank" rel="noopener">Google Scholar</a> · <a href="https://ieeexplore.ieee.org/author/37088346274" target="_blank" rel="noopener">IEEE Xplore</a> · <a href="https://orcid.org/0000-0001-7983-4013" target="_blank" rel="noopener">ORCID</a></p></div><div class="publication-stats"><span><strong>{len(PUBS)}</strong><small>Publications</small></span><span><strong>4</strong><small>Patents</small></span></div></div>
<div class="publication-toolbar"><label class="publication-search"><span aria-hidden="true">⌕</span><input id="publicationSearch" type="search" placeholder="Search by title, author, or journal" aria-label="Search publications"></label><div class="publication-filters" role="group" aria-label="Filter publications"><button class="publication-filter active" data-publication-filter="all">All work</button><button class="publication-filter" data-publication-filter="journal">Journal articles</button><button class="publication-filter" data-publication-filter="conference">Conferences</button><button class="publication-filter" data-publication-filter="patent">Patents</button></div></div>
<p class="publication-result" aria-live="polite"></p><div class="publication-list">{cards_html}</div>""")
    return page("Publications", "publications.html", body)

def teaching():
    body = """<h1>Teaching</h1>
<section class='coming-soon' aria-labelledby='teaching-status'>
<div class='coming-soon-mark' aria-hidden='true'>+</div>
<p class='eyebrow'>Teaching</p>
<h2 id='teaching-status'>Teaching page under development</h2>
<p>We are preparing this page with course material, teaching interests, and learning resources. Please check back soon for updates.</p>
</section>"""
    return page("Teaching", "teaching.html", wrap(body))

def pi():
    body = wrap("""<h1>Principal Investigator</h1>
<img class="pi-hero" src="assets/vikrant_transparent.png" alt="Dr. Vikrant Kaim">
<h2>Dr. Vikrant Kaim</h2>
<h2>Education</h2><ul>
<li>Ph.D. in Electronics and Communication, Jawaharlal Nehru University, 2017-2022. Thesis: <i>Design and Analysis of Implantable Antennas for Biomedical Applications</i>.</li>
<li>M.Tech. in Microwave Electronics, University of Delhi, 2014-2016. Thesis: Design of Transmit-Receive Module for Polarimetric Weather Radar (X-Band). Advisor: Prof. Mridula Gupta. Internship at SAMEER, IIT Bombay.</li>
<li>B.Tech. in Electronics and Communication, Bharati Vidyapeeth College of Engineering, 2010-2014. Thesis: Vehicle Security System Using RFID Technology. Advisor: Prof. Suman Yadav.</li></ul>
<h2>Experience</h2><ul>
<li>Assistant Professor, CARE, IIT Delhi. Dec 2024 to Present.</li>
<li>Assistant Professor, Department of ECE, University of Delhi. Dec 2023 to Dec 2024.</li>
<li>Postdoctoral Fellow, University of Alberta, Canada. Jan 2023 to Dec 2023. Advisor: Prof. Rambabu Karumudi.</li>
<li>Research Associate, RM Associates (Consultancy). Jan 2022 to Present. Advisor: Prof. Raj Mittra.</li>
<li>Research Assistant, SCIS, JNU. Sept 2022 to Dec 2022.</li>
<li>Senior Research Fellow (CSIR-SRF), SCIS, JNU. April 2019 to April 2022.</li></ul>
<h2>Awards</h2><ul>
<li>INAE Young Associate &amp; Engineer Award, Indian National Academy of Engineering. [2025]</li>
<li>Young Faculty Incentive Fellowship, IIT Delhi. [2024-2027]</li>
<li>Featured Article &amp; Front Cover, <i>IEEE Transactions on Biomedical Engineering</i>. [Dec 2024] and [Nov 2022]</li>
<li>Top Accessed Publication, <i>IEEE Transactions on Antennas and Propagation</i>. [Mar 2021]</li>
<li>CSIR Senior Research Fellowship. [2019-2022]</li></ul>
<h2>Professional Services</h2><p>See the <a href="professional-services.html">Professional Services</a> page for administrative roles, journal reviewing, and memberships.</p>
<div class="pi-contact"><img src="assets/profile.png" alt="Dr. Vikrant Kaim">
<div><strong>Dr. Vikrant Kaim</strong><br>Assistant Professor<br>Room 323-D, Block-III, CARE, IIT Delhi, Hauz Khas, New Delhi - 110016<br>Email: <a href="mailto:vkaim@care.iitd.ac.in">vkaim@care.iitd.ac.in</a><br>Tel.: +91-11-2659-1983</div></div>""")
    return page("Principal Investigator", "people.html", body)

def group():
    body = wrap("""<h1>People</h1><div class="group-intro"><div><p class="eyebrow">The people behind the work</p><p class="group-lead">A small, curious team building biomedical devices that connect engineering with the human body.</p></div><div class="group-counts"><span><strong>4</strong><small>Ph.D. scholars</small></span><span><strong>3</strong><small>M.Tech. students</small></span><span><strong>7</strong><small>interns</small></span></div></div>
<section class="pi-card"><div class="pi-card-mark">VK</div><div><p class="eyebrow">Principal Investigator</p><h2><a href="pi.html">Dr. Vikrant Kaim</a></h2><p>Assistant Professor · <a href="https://care.iitd.ac.in" target="_blank" rel="noopener">CARE, IIT Delhi</a></p><p class="pi-card-contact"><a href="mailto:vkaim@care.iitd.ac.in">vkaim@care.iitd.ac.in</a> · +91-11-2659-1983</p></div></section>
<section class="member-section"><div class="section-kicker"><span>01</span><h2>Ph.D. scholars</h2></div><div class="member-grid">
<article class="member-card"><div class="member-number">01</div><h3>Pritam Bag</h3><p class="member-meta">Reg. July 2025 · CARE, IIT Delhi</p><p>On-lens transceiver for power and data delivery for visual prosthesis application.</p></article>
<article class="member-card"><div class="member-number">02</div><h3>Owais Farooq</h3><p class="member-meta">Reg. July 2026 · CARE, IIT Delhi</p><p>Wireless capsule endoscopy and ingestible antenna systems for next-generation diagnostic capsules.</p></article>
<article class="member-card"><div class="member-number">03</div><h3>Mushahid Salmani</h3><p class="member-meta">Reg. Jan 2025 · SCNS, JNU · Co-Advisor</p><p>Modelling of 3-D electrodes for focused electrical stimulation of ganglion cells in the eyeball.</p></article>
<article class="member-card"><div class="member-number">04</div><h3>Fareen Rayeen</h3><p class="member-meta">Reg. Jan 2026 · Jamia Millia Islamia · Co-Advisor</p><p>RF communication systems and integrated circuits for biomedical and capsule endoscopy applications.</p></article>
</div></section>
<section class="member-section"><div class="section-kicker"><span>02</span><h2>Master’s students</h2></div><div class="member-grid member-grid-three">
<article class="member-card"><h3>Nikhil Kalta</h3><p class="member-meta">2024–26 · M.Tech. · CARE, IIT Delhi</p><p>Electromagnetic stimulation system for investigation of heart-rate modulation.</p></article>
<article class="member-card"><h3>Raghvendra Pathak</h3><p class="member-meta">2025–27 · M.Tech. · CARE, IIT Delhi</p><p>SAR-focused microwave reflection tomography based stroke imaging in head.</p></article>
<article class="member-card"><h3>Anurag</h3><p class="member-meta">2025–27 · M.Tech. · CARE, IIT Delhi</p><p>Mathematical modelling of radiated fields from implantable antennas in the human torso.</p></article>
</div></section>
<section class="member-section"><div class="section-kicker"><span>03</span><h2>Interns</h2></div><div class="intern-list"><p><strong>Ravish S. Patel</strong><span>2026 · PDEU</span>Design and EM simulation of TMS coils.</p><p><strong>Sruthi Balakrishnan</strong><span>2026 · Amrita Vidyapeetham</span>Design and simulation of magneto-electric antenna.</p><p><strong>Preyash Prakash</strong><span>2025–26 · IIIT-Delhi</span>Transient analysis of pulse broadening in narrowband antennas.</p><p><strong>Sumit Sharma</strong><span>2025–26 · NIT Srinagar</span>EM analysis of electric and magnetic dipoles for implant antennas.</p><p><strong>Irtifa Aalam</strong><span>2025–26 · NIT Srinagar</span>RSS-based ML-assisted localization and tracking of a wireless capsule endoscope.</p><p><strong>Ram &amp; Sarvesh</strong><span>2025 · Faculty of Technology, DU</span>Wirelessly powered biotelemetric endovascular aortic stent antenna system.</p><p><strong>Rishabh &amp; Nikhil</strong><span>2025 · Faculty of Technology, DU</span>Endovascular aortic stent system with antenna characteristics.</p></div></section>
<section class="join-card" id="join"><div><p class="eyebrow">There is room for more</p><h2>Build the next experiment with us.</h2><p>Prospective Ph.D. and M.Tech. students and interns can explore our <a href="research.html">research</a> and email a CV, transcripts, and a statement of purpose.</p></div><a class="join-button" href="mailto:vkaim@care.iitd.ac.in">Email Dr. Kaim ↗</a></section>""")
    return page("Group", "people.html", body)

def people():
    body = wrap("""<h1>People</h1>
<h2>Principal Investigator</h2><p><a href="pi.html">Dr. Vikrant Kaim</a>, Assistant Professor, CARE, IIT Delhi</p>
<h2>Group</h2><p><a href="group.html">Bio Electromagnetic Research Group</a>, Ph.D. scholars, M.Tech. students, and interns</p>""")
    return page("People", "people.html", body)

def gallery():
    body = """<h1>Gallery</h1>
<section class='coming-soon' aria-labelledby='gallery-status'>
<div class='coming-soon-mark' aria-hidden='true'>+</div>
<p class='eyebrow'>Gallery</p>
<h2 id='gallery-status'>Gallery under development</h2>
<p>We are preparing a selection of photographs from our research, laboratory work, and group activities. Please check back soon for updates.</p>
</section>"""
    return page("Gallery", "gallery.html", wrap(body))

PAGES = {
    "index.html": home(),
    "research.html": research(),
    "research-funding.html": funding(),
    "facilities.html": facilities(),
    "professional-services.html": services(),
    "invited-talks.html": talks(),
    "publications.html": publications(),
    "teaching.html": teaching(),
    "pi.html": pi(),
    "group.html": group(),
    "people.html": people(),
    "gallery.html": gallery(),
}
search = []
for name, content in PAGES.items():
    title = html.unescape(content.split('<title>')[1].split(' | ')[0])
    text = html.unescape(plain(content.split('<main>')[1].split('</main>')[0]))
    search.append([name, title, text])
    (ROOT / name).write_text(content)
(ROOT / 'search-index.js').write_text('const pages = ' + json.dumps(search) + ';\n')
print(f"wrote {len(PAGES)} pages, {len(PUBS)} publications parsed")
