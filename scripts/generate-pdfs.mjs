import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const outDir = path.join(root, 'public');
const photoPath = path.join(outDir, 'marcel-wlotzka.jpg');

const A4 = { w: 595.28, h: 841.89 };
const M = 36;
const CONTENT_W = A4.w - (M * 2);
const BOTTOM = A4.h - 44;

const colors = {
  bg: '#020617',
  bg2: '#0f172a',
  surface: '#111c30',
  surface2: '#16243b',
  surface3: '#0b1220',
  border: '#27364f',
  borderStrong: '#3d4f6c',
  text: '#f8fafc',
  textSoft: '#cbd5e1',
  muted: '#94a3b8',
  accent: '#67e8f9',
  accentStrong: '#22d3ee',
  accentDark: '#083344',
  badgeBg: '#3a2f16',
  badgeText: '#fde68a',
  white: '#ffffff',
};

const LINKEDIN = 'linkedin.com/in/marcel-wlotzka-5b61a0a4';

const common = {
  name: 'Marcel Wlotzka',
  email: 'marcel@wlotzka.org',
  linkedin: LINKEDIN,
  photo: photoPath,
  skills: {
    de: [
      { group: 'Programmiersprachen', items: ['Objective-C', 'Swift', 'C / C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'ASP.NET'] },
      { group: 'Systeme & Frameworks', items: ['Linux-Serveradministration', 'Windows-Serveradministration', 'Polymer', 'ReactJS', 'Vue.js', 'Symfony', 'Laravel', 'Node.js', 'Chromium Embedded Framework', 'Immersive Erfahrungen', 'Gaussian Splats'] },
    ],
    en: [
      { group: 'Programming Languages', items: ['Objective-C', 'Swift', 'C / C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'ASP.NET'] },
      { group: 'Systems & Frameworks', items: ['Linux server administration', 'Windows server administration', 'Polymer', 'ReactJS', 'Vue.js', 'Symfony', 'Laravel', 'Node.js', 'Chromium Embedded Framework', 'Immersive Experiences', 'Gaussian Splats'] },
    ],
  },
};

const cv = {
  de: {
    file: 'Marcel_Wlotzka_Lebenslauf_DE.pdf',
    title: 'Lebenslauf',
    role: 'Sachgebietsleiter IT Strategie und Architektur',
    degree: 'M.Sc. Informatik',
    location: 'Groß-Umstadt, Deutschland',
    born: 'Geboren am 9. August 1989 in Goch',
    maritalStatus: 'Verheiratet, 2 Kinder',
    tagline: 'IT-Strategie, Architektur und Innovation mit Praxisnähe: von Smart-City-Plattformen über KI und Automatisierung bis zu skalierbaren digitalen Lösungen.',
    profileText: 'Ich verbinde technologische Tiefe mit strategischer Perspektive. Mein Schwerpunkt liegt darauf, neue Technologien für den Unternehmenskontext nutzbar zu machen, Architekturentscheidungen tragfähig zu gestalten und Teams bei der Umsetzung digitaler Lösungen zu befähigen.',
    highlights: [
      'Disziplinarische und fachliche Führung',
      'IT-Strategie & Architektur',
      'SmartCity-Plattform ausgezeichnet mit VKU Innovationspreis 2023',
      'Softwareentwicklung, App-Entwicklung & Cloud-nahe Architekturen',
    ],
    stats: [
      { label: 'Jahre IT-Erfahrung', value: '18+' },
      { label: 'Mainova Stationen', value: '4' },
      { label: 'Abschluss', value: 'M.Sc.' },
      { label: 'Technologiefelder', value: 'KI · VR · SmartCity' },
    ],
    sections: {
      profileEyebrow: 'Kurzprofil',
      profileTitle: 'Profil',
      experienceEyebrow: 'Werdegang',
      experienceTitle: 'Beruflicher Werdegang',
      educationEyebrow: 'Ausbildung',
      educationTitle: 'Schule & Studium',
      skillsEyebrow: 'Technologien',
      skillsTitle: 'Kenntnisse & Technologien',
      languagesTitle: 'Sprachen',
      hobbiesTitle: 'Hobbies',
      contactTitle: 'Kontakt',
    },
    filters: { leadership: 'Führung', architecture: 'Architektur', development: 'Entwicklung', innovation: 'Innovation' },
    experience: [
      { period: '01/2026 - Heute', company: 'Mainova AG', role: 'Sachgebietsleiter IT Strategie und Architektur', tags: ['leadership', 'architecture'], bullets: ['Disziplinarische und fachliche Führung', 'KI-Beauftragter'] },
      { period: '10/2024 - 12/2025', company: 'Mainova AG', role: 'IT Architekt', tags: ['architecture'], bullets: ['Mainova IT'] },
      { period: '09/2020 - 10/2024', company: 'Mainova AG', role: 'SmartCity Solution Architekt', tags: ['architecture', 'innovation', 'development'], badge: 'VKU Innovationspreis 2023', bullets: ['Entwicklung der SmartCity Plattform der Mainova', 'Ausgezeichnet mit dem VKU Innovationspreis 2023'] },
      { period: '09/2018 - 09/2020', company: 'Mainova AG', role: 'IT Innovation Manager', tags: ['innovation'], bullets: ['Evaluation neuer Technologien in der Energiewirtschaft', 'Schulung von Mitarbeitenden zu neuen Technologiefeldern', 'Projekte in KI, VR, SmartCity, Blockchain sowie Prozessoptimierung und Automatisierung'] },
      { period: '09/2016 - 09/2018', company: 'CMF Advertising GmbH', role: 'Leiter der Softwareentwicklung', tags: ['leadership', 'development'], bullets: ['Eigenverantwortliche Entwicklung von Web- und App-Projekten auf Kundenwunsch', 'Koordination des Teams mit anderen Abteilungen'] },
      { period: '08/2014 - 08/2016', company: '2VizCon GmbH, Neu-Isenburg', role: 'App Developer', tags: ['development'], bullets: ['Entwicklung von Apps für iOS, Android, Windows und Windows Phone', 'Weiterentwicklung eines App-Containers zur Darstellung webbasierter Inhalte', 'Entwicklung automatischer Build-Prozesse für Apps', 'Beratung der Geschäftsführung und Kunden in App-Fragen'] },
      { period: '08/2009 - 08/2014', company: 'KWP GmbH & Co. KG, Neu-Isenburg', role: 'Werkstudent Web Developer', tags: ['development'], bullets: ['Werkstudent, zwei Tage pro Woche als Web Developer', 'Eigenständige Weiterbildung zum App Developer', 'Verantwortung für viele IT-relevante Anliegen'] },
      { period: '09/2008 - 06/2009', company: 'XYQOM GmbH, Waldbröl bei Köln', role: 'Schulische Aushilfe Template & Webentwicklung', tags: ['development'], bullets: ['Template-Umsetzung in TypoLight / Contao für Kundenwebseiten', 'Erstellung kleinerer TypoLight-Erweiterungen', 'HTML5-Bestellsystem mit Konfigurator für KRONE-Sattelauflieger'] },
      { period: '07/2007 - 09/2009', company: 'Da Source Distribution, Köln', role: 'Schulische Aushilfe Online-Shop', tags: ['development'], bullets: ['Pflege eines ASP.NET-basierten Online-Shops für DJ-Equipment und Schallplatten', 'API-Anbindung zur Synchronisation von Produktinformationen und Mengenangaben mit eBay und internationalen Online-Shops'] },
    ],
    education: [
      { period: '04/2013 - 08/2018', institution: 'Technische Universität Darmstadt', title: 'Master of Science Informatik mit Anwendungsfach IT-Management', grade: 'Durchschnitt: 1,87', details: ['Schwerpunkte: Data and Knowledge Engineering, Human Computer Systems, Net Centric Systems, Software Engineering', 'Master Thesis: Kontextsensitives Nachschlagen von lexikalisch-semantischen und syntaktischen Angaben in Schreibassistenzsystemen, verfasst in Englisch'] },
      { period: '10/2009 - 04/2013', institution: 'Technische Universität Darmstadt', title: 'Bachelor of Science Informatik', grade: 'Durchschnitt: 2,5', details: ['Bachelor Thesis: Delay-tolerante Datenübertragung in mobilen Sensornetzen, verfasst in Deutsch'] },
      { period: '1996 - 2009', institution: 'Willibrord Gymnasium Emmerich, NRW', title: 'Abitur', grade: 'Durchschnitt: 2,3', details: ['Abiturfächer: Mathe LK, Geschichte LK, Englisch, Informatik'] },
    ],
    languages: ['Deutsch', 'Englisch in Wort und Schrift'],
    hobbies: ['Badminton', 'Drohne fliegen', 'Gitarre spielen', '3D-Druck'],
  },
  en: {
    file: 'Marcel_Wlotzka_CV_EN.pdf',
    title: 'Curriculum Vitae',
    role: 'Head of IT Strategy and Architecture Team',
    degree: 'M.Sc. Computer Science',
    location: 'Groß-Umstadt, Germany',
    born: 'Born on August 9, 1989 in Goch, Germany',
    maritalStatus: 'Married, 2 children',
    tagline: 'IT strategy, architecture and innovation with hands-on depth: from smart-city platforms to AI, automation and scalable digital solutions.',
    profileText: 'I combine technical depth with a strategic perspective. My focus is on making emerging technologies usable in an enterprise context, shaping sustainable architecture decisions and enabling teams to implement digital solutions.',
    highlights: [
      'Disciplinary and functional leadership',
      'IT strategy & architecture',
      'SmartCity platform awarded with the VKU Innovation Award 2023',
      'Software development, app development and cloud-adjacent architectures',
    ],
    stats: [
      { label: 'Years of IT experience', value: '18+' },
      { label: 'Mainova roles', value: '4' },
      { label: 'Degree', value: 'M.Sc.' },
      { label: 'Technology fields', value: 'AI · VR · SmartCity' },
    ],
    sections: {
      profileEyebrow: 'Profile',
      profileTitle: 'Profile',
      experienceEyebrow: 'Career',
      experienceTitle: 'Professional Experience',
      educationEyebrow: 'Education',
      educationTitle: 'Education',
      skillsEyebrow: 'Technologies',
      skillsTitle: 'Skills & Technologies',
      languagesTitle: 'Languages',
      hobbiesTitle: 'Hobbies',
      contactTitle: 'Contact',
    },
    filters: { leadership: 'Leadership', architecture: 'Architecture', development: 'Development', innovation: 'Innovation' },
    experience: [
      { period: '01/2026 - Present', company: 'Mainova AG', role: 'Head of IT Strategy and Architecture Team', tags: ['leadership', 'architecture'], bullets: ['Disciplinary and functional leadership', 'AI Officer'] },
      { period: '10/2024 - 12/2025', company: 'Mainova AG', role: 'IT Architect', tags: ['architecture'], bullets: ['Mainova IT'] },
      { period: '09/2020 - 10/2024', company: 'Mainova AG', role: 'SmartCity Solution Architect', tags: ['architecture', 'innovation', 'development'], badge: 'VKU Innovation Award 2023', bullets: ["Development of Mainova's SmartCity platform", 'Awarded with the VKU Innovation Award 2023'] },
      { period: '09/2018 - 09/2020', company: 'Mainova AG', role: 'IT Innovation Manager', tags: ['innovation'], bullets: ['Evaluation of emerging technologies in the energy sector', 'Training employees in new technology areas', 'Projects in AI, VR, SmartCity, blockchain and internal process optimization / automation'] },
      { period: '09/2016 - 09/2018', company: 'CMF Advertising GmbH', role: 'Head of Software Development', tags: ['leadership', 'development'], bullets: ['Independent development of customer-specific web and app projects', 'Coordination of the team with other departments'] },
      { period: '08/2014 - 08/2016', company: '2VizCon GmbH, Neu-Isenburg', role: 'App Developer', tags: ['development'], bullets: ['Development of apps for iOS, Android, Windows and Windows Phone', 'Further development of an app container for displaying web-based content', 'Development of automated build processes for apps', 'Advising management and customers on app-related questions'] },
      { period: '08/2009 - 08/2014', company: 'KWP GmbH & Co. KG, Neu-Isenburg', role: 'Working Student Web Developer', tags: ['development'], bullets: ['Working student, two days per week as web developer', 'Self-directed development into app development', 'Responsible for many IT-related topics'] },
      { period: '09/2008 - 06/2009', company: 'XYQOM GmbH, Waldbröl near Cologne', role: 'Student Assistant Template & Web Development', tags: ['development'], bullets: ['Template implementation in TypoLight / Contao for customer websites', 'Creation of smaller TypoLight extensions', 'HTML5 ordering system with configurator for KRONE semi-trailers'] },
      { period: '07/2007 - 09/2009', company: 'Da Source Distribution, Cologne', role: 'Student Assistant Online Shop', tags: ['development'], bullets: ['Maintenance of an ASP.NET-based online shop for DJ equipment and vinyl records', 'API integration for synchronizing product information and quantities with eBay and international online shops'] },
    ],
    education: [
      { period: '04/2013 - 08/2018', institution: 'Technical University of Darmstadt', title: 'Master of Science Computer Science with minor in IT Management', grade: 'Grade average: 1.87', details: ['Focus areas: Data and Knowledge Engineering, Human Computer Systems, Net Centric Systems, Software Engineering', 'Master thesis: Context-sensitive lookup of lexical-semantic and syntactic information in writing assistance systems, written in English'] },
      { period: '10/2009 - 04/2013', institution: 'Technical University of Darmstadt', title: 'Bachelor of Science Computer Science', grade: 'Grade average: 2.5', details: ['Bachelor thesis: Delay-tolerant data transmission in mobile sensor networks, written in German'] },
      { period: '1996 - 2009', institution: 'Willibrord Gymnasium Emmerich, NRW', title: 'Abitur / German university entrance qualification', grade: 'Grade average: 2.3', details: ['Exam subjects: Mathematics advanced course, History advanced course, English, Computer Science'] },
    ],
    languages: ['German', 'English spoken and written'],
    hobbies: ['Badminton', 'Flying drones', 'Playing guitar', '3D printing'],
  },
};

function opacity(doc, value, draw) {
  doc.save();
  doc.opacity(value);
  draw();
  doc.restore();
}

function paintPage(doc, pageNum, t) {
  doc.rect(0, 0, A4.w, A4.h).fill(colors.bg);

  const gradient = doc.linearGradient(0, 0, A4.w, A4.h);
  gradient.stop(0, '#020617').stop(0.58, '#0f172a').stop(1, '#07111f');
  doc.rect(0, 0, A4.w, A4.h).fill(gradient);

  opacity(doc, 0.18, () => {
    doc.circle(110, 86, 140).fill(colors.accentStrong);
    doc.circle(505, 74, 120).fill('#3b82f6');
  });
  opacity(doc, 0.08, () => {
    doc.circle(510, 720, 190).fill(colors.accent);
  });

  doc.strokeColor(colors.border).lineWidth(0.7).moveTo(M, A4.h - 28).lineTo(A4.w - M, A4.h - 28).stroke();
  doc.fillColor(colors.muted).font('Helvetica').fontSize(7.5)
    .text(`${common.name} · ${t.title}`, M, A4.h - 22, { width: CONTENT_W / 2 });
  doc.text(String(pageNum), A4.w - M - 40, A4.h - 22, { width: 40, align: 'right' });
}

function glass(doc, x, y, w, h, radius = 18, fill = colors.surface) {
  opacity(doc, 0.82, () => {
    doc.roundedRect(x, y, w, h, radius).fill(fill);
  });
  doc.roundedRect(x, y, w, h, radius).strokeColor(colors.border).lineWidth(0.8).stroke();
}

function pill(doc, x, y, text, options = {}) {
  const fontSize = options.fontSize || 8;
  const padX = options.padX || 8;
  const padY = options.padY || 5;
  const bg = options.bg || colors.surface2;
  const fg = options.fg || colors.textSoft;
  doc.font(options.bold ? 'Helvetica-Bold' : 'Helvetica').fontSize(fontSize);
  const w = Math.min(options.maxWidth || 170, doc.widthOfString(text) + padX * 2);
  const h = fontSize + padY * 2;
  opacity(doc, options.opacity || 0.9, () => {
    doc.roundedRect(x, y, w, h, h / 2).fill(bg);
  });
  doc.roundedRect(x, y, w, h, h / 2).strokeColor(options.border || colors.border).lineWidth(0.5).stroke();
  const textOptions = options.noWrap ? { lineBreak: false } : { width: w - padX * 2, lineBreak: false };
  doc.fillColor(fg).text(text, x + padX, y + padY - 0.5, textOptions);
  return { w, h };
}

function clippedImage(doc, imagePath, x, y, w, h, radius) {
  if (!fs.existsSync(imagePath)) return;
  doc.save();
  doc.roundedRect(x, y, w, h, radius).clip();
  doc.image(imagePath, x, y, { cover: [w, h], align: 'center', valign: 'center' });
  doc.restore();
}

function sectionHeader(doc, t, eyebrow, title, x, y, width = CONTENT_W) {
  doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(8.5)
    .text(eyebrow.toUpperCase(), x, y, { width, characterSpacing: 1.5 });
  y = doc.y + 5;
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(22)
    .text(title, x, y, { width, lineGap: 0 });
  y = doc.y + 13;
  doc.moveTo(x, y).lineTo(x + 48, y).strokeColor(colors.accentStrong).lineWidth(2).stroke();
  return y + 16;
}

function wrapHeight(doc, text, width, font = 'Helvetica', size = 9.5, lineGap = 2) {
  doc.font(font).fontSize(size);
  return doc.heightOfString(text, { width, lineGap });
}

function drawBullets(doc, bullets, x, y, width, size = 9) {
  for (const bullet of bullets) {
    const h = wrapHeight(doc, bullet, width - 16, 'Helvetica', size, 2);
    doc.circle(x + 3.5, y + 5, 2).fill(colors.accentStrong);
    doc.fillColor(colors.textSoft).font('Helvetica').fontSize(size)
      .text(bullet, x + 15, y, { width: width - 16, lineGap: 2 });
    y += h + 6;
  }
  return y;
}

function chipRow(doc, items, x, y, width, options = {}) {
  const gap = options.gap || 6;
  let cx = x;
  let cy = y;
  let rowH = 0;
  for (const item of items) {
    doc.font('Helvetica-Bold').fontSize(options.fontSize || 7.8);
    const chipW = Math.min(width, doc.widthOfString(item) + 17);
    const chipH = (options.fontSize || 7.8) + 10;
    if (cx > x && cx + chipW > x + width) {
      cx = x;
      cy += rowH + gap;
      rowH = 0;
    }
    pill(doc, cx, cy, item, {
      fontSize: options.fontSize || 7.8,
      padX: 8.5,
      padY: 5,
      bg: options.bg || colors.surface2,
      fg: options.fg || colors.textSoft,
      border: options.border || colors.border,
      opacity: options.opacity || 0.86,
      bold: true,
      maxWidth: chipW,
      noWrap: true,
    });
    cx += chipW + gap;
    rowH = Math.max(rowH, chipH);
  }
  return cy + rowH;
}

function ensurePage(ctx, y, need = 90) {
  if (y + need <= BOTTOM) return y;
  ctx.doc.addPage();
  ctx.pageNum += 1;
  paintPage(ctx.doc, ctx.pageNum, ctx.t);
  return 52;
}

function drawHero(ctx) {
  const { doc, t } = ctx;
  let y = 46;

  pill(doc, M, y, t.degree, {
    bg: colors.accentDark,
    fg: colors.accent,
    border: colors.borderStrong,
    fontSize: 9,
    padX: 10,
    padY: 6,
    bold: true,
  });

  y += 36;
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(42)
    .text(common.name, M, y, { width: 330, lineGap: -1 });
  y = doc.y + 8;
  doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(15)
    .text(t.role, M, y, { width: 336, lineGap: 2 });
  y = doc.y + 18;
  doc.fillColor(colors.textSoft).font('Helvetica').fontSize(11.4)
    .text(t.tagline, M, y, { width: 336, lineGap: 5 });

  const contactY = doc.y + 20;
  pill(doc, M, contactY, common.email, { bg: colors.white, fg: colors.bg, border: colors.white, fontSize: 8.4, padX: 10, padY: 6, bold: true });
  pill(doc, M + 142, contactY, t.location, { bg: colors.surface2, fg: colors.textSoft, fontSize: 8.4, padX: 10, padY: 6, bold: true });

  const cardX = 393;
  const cardY = 46;
  const cardW = 166;
  const cardH = 320;
  glass(doc, cardX, cardY, cardW, cardH, 22, colors.surface);
  clippedImage(doc, common.photo, cardX + 14, cardY + 14, cardW - 28, 132, 17);

  let infoY = cardY + 160;
  const info = [t.location, t.born, t.maritalStatus];
  for (const line of info) {
    doc.fillColor(colors.textSoft).font('Helvetica').fontSize(8.4)
      .text(line, cardX + 16, infoY, { width: cardW - 32, lineGap: 1.5 });
    infoY = doc.y + 8;
  }

  for (const h of t.highlights.slice(0, 2)) {
    const hH = wrapHeight(doc, h, cardW - 34, 'Helvetica-Bold', 7.7, 1.2) + 13;
    glass(doc, cardX + 14, infoY, cardW - 28, hH, 10, colors.surface3);
    doc.fillColor(colors.text).font('Helvetica-Bold').fontSize(7.7)
      .text(h, cardX + 22, infoY + 7, { width: cardW - 44, lineGap: 1.2 });
    infoY += hH + 7;
  }

  y = 394;
  const statGap = 10;
  const statW = (CONTENT_W - statGap * 3) / 4;
  for (let i = 0; i < t.stats.length; i += 1) {
    const stat = t.stats[i];
    const x = M + i * (statW + statGap);
    glass(doc, x, y, statW, 76, 16, colors.surface);
    const valueSize = stat.value.length > 9 ? 13.5 : 21;
    doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(valueSize)
      .text(stat.value, x + 13, y + 14, { width: statW - 26, lineGap: 1 });
    const labelY = Math.min(y + 54, doc.y + 7);
    doc.fillColor(colors.muted).font('Helvetica').fontSize(8)
      .text(stat.label, x + 13, labelY, { width: statW - 26, lineGap: 1.2 });
  }

  y += 110;
  y = sectionHeader(doc, t, t.sections.profileEyebrow, t.sections.profileTitle, M, y);
  const leftW = 178;
  const rightW = CONTENT_W - leftW - 14;
  const profileH = Math.max(160, wrapHeight(doc, t.profileText, rightW - 28, 'Helvetica', 11, 4) + 44);

  glass(doc, M, y, leftW, profileH, 18, colors.surface);
  doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(9)
    .text(t.degree, M + 16, y + 18, { width: leftW - 32, characterSpacing: 0.5 });
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(15)
    .text(t.role, M + 16, doc.y + 10, { width: leftW - 32, lineGap: 2 });
  doc.fillColor(colors.muted).font('Helvetica').fontSize(8.8)
    .text(`${common.linkedin}\n${common.email}`, M + 16, doc.y + 14, { width: leftW - 32, lineGap: 4 });

  glass(doc, M + leftW + 14, y, rightW, profileH, 18, colors.surface);
  doc.fillColor(colors.textSoft).font('Helvetica').fontSize(11)
    .text(t.profileText, M + leftW + 28, y + 22, { width: rightW - 28, lineGap: 4 });

  return y + profileH + 38;
}

function experienceHeight(doc, item, width, t) {
  const bulletWidth = width - 34;
  let h = 62;
  h += wrapHeight(doc, item.role, width - 30, 'Helvetica-Bold', 12, 2);
  h += wrapHeight(doc, `${item.company} · ${item.period}`, width - 30, 'Helvetica', 8.8, 1.5);
  for (const bullet of item.bullets) {
    h += wrapHeight(doc, bullet, bulletWidth - 16, 'Helvetica', 9, 2) + 6;
  }
  const labels = [...(item.badge ? [item.badge] : []), ...item.tags.map((tag) => t.filters[tag])];
  h += Math.ceil(labels.join('').length / 72) * 22;
  return h;
}

function drawExperience(ctx, startY) {
  const { doc, t } = ctx;
  let y = ensurePage(ctx, startY, 210);
  y = sectionHeader(doc, t, t.sections.experienceEyebrow, t.sections.experienceTitle, M, y);

  const lineX = M + 11;
  const cardX = M + 34;
  const cardW = CONTENT_W - 34;

  for (const item of t.experience) {
    const h = experienceHeight(doc, item, cardW, t);
    y = ensurePage(ctx, y, h + 26);
    doc.strokeColor(colors.borderStrong).lineWidth(1).moveTo(lineX, y - 4).lineTo(lineX, y + h + 18).stroke();
    doc.circle(lineX, y + 24, 6).fill(colors.accentStrong);
    opacity(doc, 0.28, () => doc.circle(lineX, y + 24, 15).fill(colors.accentStrong));

    glass(doc, cardX, y, cardW, h, 18, colors.surface);
    doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(8.4)
      .text(item.period, cardX + 18, y + 16, { width: cardW - 36 });
    doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(12)
      .text(item.role, cardX + 18, doc.y + 6, { width: cardW - 36, lineGap: 2 });
    doc.fillColor(colors.muted).font('Helvetica').fontSize(8.8)
      .text(item.company, cardX + 18, doc.y + 3, { width: cardW - 36 });

    let contentY = doc.y + 12;
    const labels = [...(item.badge ? [item.badge] : []), ...item.tags.map((tag) => t.filters[tag])];
    if (labels.length) {
      contentY = chipRow(doc, labels, cardX + 18, contentY, cardW - 36, {
        bg: item.badge ? colors.badgeBg : colors.surface2,
        fg: colors.textSoft,
        border: colors.border,
        fontSize: 7.4,
      }) + 12;
    }
    drawBullets(doc, item.bullets, cardX + 20, contentY, cardW - 40, 9);
    y += h + 18;
  }
  return y + 18;
}

function educationHeight(doc, entry, width) {
  let h = 66;
  h += wrapHeight(doc, entry.title, width - 28, 'Helvetica-Bold', 11.2, 2);
  h += wrapHeight(doc, `${entry.institution} · ${entry.grade}`, width - 28, 'Helvetica', 8.8, 1.5);
  for (const detail of entry.details) {
    h += wrapHeight(doc, detail, width - 44, 'Helvetica', 8.8, 2) + 4;
  }
  return h;
}

function drawEducation(ctx, startY) {
  const { doc, t } = ctx;
  const gap = 12;
  const cardW = (CONTENT_W - gap * 2) / 3;
  const heights = t.education.map((entry) => educationHeight(doc, entry, cardW));
  const rowH = Math.max(...heights);
  let y = ensurePage(ctx, startY, rowH + 116);
  y = sectionHeader(doc, t, t.sections.educationEyebrow, t.sections.educationTitle, M, y);
  y = ensurePage(ctx, y, rowH + 30);

  t.education.forEach((entry, i) => {
    const x = M + i * (cardW + gap);
    glass(doc, x, y, cardW, rowH, 16, colors.surface);
    doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(8)
      .text(entry.period, x + 14, y + 15, { width: cardW - 28 });
    doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(11.2)
      .text(entry.title, x + 14, doc.y + 7, { width: cardW - 28, lineGap: 2 });
    doc.fillColor(colors.muted).font('Helvetica').fontSize(8.8)
      .text(entry.institution, x + 14, doc.y + 6, { width: cardW - 28, lineGap: 1.5 });
    pill(doc, x + 14, doc.y + 8, entry.grade, { bg: colors.surface2, fg: colors.textSoft, fontSize: 7.5, padX: 8, padY: 5, bold: true });
    let dy = doc.y + 16;
    for (const detail of entry.details) {
      dy = drawBullets(doc, [detail], x + 15, dy, cardW - 30, 8.3);
    }
  });

  return y + rowH + 38;
}

function drawSkillCard(doc, title, items, x, y, w) {
  const chipHeight = (() => {
    let cx = x + 16;
    let cy = y + 58;
    let rowH = 0;
    doc.font('Helvetica-Bold').fontSize(7.8);
    for (const item of items) {
      const chipW = Math.min(w - 32, doc.widthOfString(item) + 17);
      const chipH = 17.8;
      if (cx > x + 16 && cx + chipW > x + w - 16) {
        cx = x + 16;
        cy += rowH + 6;
        rowH = 0;
      }
      cx += chipW + 6;
      rowH = Math.max(rowH, chipH);
    }
    return cy + rowH - y + 18;
  })();

  glass(doc, x, y, w, chipHeight, 16, colors.surface);
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(13)
    .text(title, x + 16, y + 18, { width: w - 32 });
  chipRow(doc, items, x + 16, y + 50, w - 32, { bg: colors.surface2, fg: colors.textSoft, fontSize: 7.8 });
  return chipHeight;
}

function drawSkills(ctx, startY) {
  const { doc, t, lang } = ctx;
  let y = ensurePage(ctx, startY, 220);
  y = sectionHeader(doc, t, t.sections.skillsEyebrow, t.sections.skillsTitle, M, y);

  const gap = 14;
  const cardW = (CONTENT_W - gap) / 2;
  const groups = common.skills[lang];
  const h1 = drawSkillCard(doc, groups[0].group, groups[0].items, M, y, cardW);
  const h2 = drawSkillCard(doc, groups[1].group, groups[1].items, M + cardW + gap, y, cardW);
  y += Math.max(h1, h2) + 16;

  const languageW = lang === 'de' ? 300 : (CONTENT_W - gap) / 2;
  const hobbiesW = CONTENT_W - gap - languageW;
  const leftItems = t.languages;
  const rightItems = t.hobbies;
  const lowerH = 112;
  y = ensurePage(ctx, y, lowerH + 58);
  const startedClosingPage = y === 52;
  if (startedClosingPage) {
    const closingTitle = lang === 'de' ? 'Sprachen, Hobbies & Kontakt' : 'Languages, Hobbies & Contact';
    const closingEyebrow = lang === 'de' ? 'Kontakt' : 'Contact';
    y = sectionHeader(doc, t, closingEyebrow, closingTitle, M, y);
  }

  glass(doc, M, y, languageW, lowerH, 16, colors.surface);
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(13)
    .text(t.sections.languagesTitle, M + 16, y + 18, { width: languageW - 32 });
  chipRow(doc, leftItems, M + 16, y + 50, languageW - 32, { bg: colors.surface2, fg: colors.textSoft, fontSize: 8 });

  const hobbiesX = M + languageW + gap;
  glass(doc, hobbiesX, y, hobbiesW, lowerH, 16, colors.surface);
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(13)
    .text(t.sections.hobbiesTitle, hobbiesX + 16, y + 18, { width: hobbiesW - 32 });
  chipRow(doc, rightItems, hobbiesX + 16, y + 50, hobbiesW - 32, { bg: colors.surface2, fg: colors.textSoft, fontSize: 8 });

  y += lowerH + 30;
  const contactH = 76;
  y = ensurePage(ctx, y, contactH + 30);
  glass(doc, M, y, CONTENT_W, contactH, 18, colors.surface2);
  doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(8.5)
    .text(t.sections.contactTitle.toUpperCase(), M + 18, y + 16, { characterSpacing: 1.4 });
  doc.fillColor(colors.white).font('Helvetica-Bold').fontSize(12)
    .text(common.email, M + 18, doc.y + 7, { width: 220 });
  doc.fillColor(colors.textSoft).font('Helvetica').fontSize(9)
    .text(`${common.linkedin} · ${t.location}`, M + 18, doc.y + 4, { width: CONTENT_W - 36 });

  if (startedClosingPage) {
    y += contactH + 30;
    doc.fillColor(colors.accent).font('Helvetica-Bold').fontSize(8.5)
      .text('HIGHLIGHTS', M, y, { width: CONTENT_W, characterSpacing: 1.5 });
    y = doc.y + 10;
    const highlightGap = 12;
    const highlightW = (CONTENT_W - highlightGap) / 2;
    const highlightH = 62;
    for (let i = 0; i < t.highlights.length; i += 1) {
      const x = M + (i % 2) * (highlightW + highlightGap);
      const hy = y + Math.floor(i / 2) * (highlightH + highlightGap);
      glass(doc, x, hy, highlightW, highlightH, 14, colors.surface);
      doc.circle(x + 18, hy + 21, 3).fill(colors.accentStrong);
      doc.fillColor(colors.textSoft).font('Helvetica-Bold').fontSize(8.6)
        .text(t.highlights[i], x + 31, hy + 15, { width: highlightW - 46, lineGap: 2 });
    }
  }

  return y + contactH + 26;
}

function generate(lang) {
  const t = cv[lang];
  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    bufferPages: false,
    info: { Title: `${common.name} - ${t.title}`, Author: common.name },
  });

  fs.mkdirSync(outDir, { recursive: true });
  doc.pipe(fs.createWriteStream(path.join(outDir, t.file)));

  const ctx = { doc, t, lang, pageNum: 1 };
  paintPage(doc, ctx.pageNum, t);
  let y = drawHero(ctx);
  y = drawExperience(ctx, y);
  y = drawEducation(ctx, y);
  drawSkills(ctx, y);

  doc.end();
  console.log(`Generated public/${t.file}`);
}

generate('de');
generate('en');
