'use strict';

/* /resume/ says what the résumé PDF says, word for word. The list below was
   read out of the PDF when the page was made; the hash ties the two together.
   A new PDF fails this test on purpose: read the page against it, then update
   the list and the hash. */

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.join(__dirname, '..', '..');
const html = fs.readFileSync(path.join(ROOT, 'resume/index.html'), 'utf8');
const text = html.replace(/<(style|script)[\s\S]*?<\/\1>/g, ' ').replace(/<\/dt><dd>/g, ': ').replace(/<[^>]+>/g, '\n')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const shown = text.split('\n').map((l) => l.trim());

const PDF_SHA256 = '6d83e10dbd240927ad69fdbe6114e50aab696762b128f532e563b5a436a37d67';
const LINES = [
  "Founder who sold door to door at 18, closed jobs on site, and built AI tools that cut proposal time from 30 minutes to 5.",
  "Elon University, Martha and Spencer Love School of Business, Elon, NC",
  "Expected May 2027",
  "Bachelor of Science in Business Administration, Finance | Minors: Entrepreneurship, Mandarin Chinese",
  "True North Services LLC, Chicago North Shore, IL",
  "May 2023 – Present",
  "Founder and CEO",
  "Started the business at 18 and sold it door to door, with flyers and on Nextdoor: 50+ clients and five-figure revenue in the first summer",
  "Grew the customer base 68% with hand-built local marketing on Nextdoor, Instagram and Facebook",
  "Set the company quote process, marketing standard and referral incentive at the first all-hands (Jul 2026)",
  "Lead a team of 11+ on a manager-contractor model with a $100 job minimum",
  "Student Maintenance LLC, Glenview, IL",
  "Dec 2024 – Jul 2025",
  "Chief Marketing Officer",
  "Ran marketing and the student sales crew; quoted and closed jobs on site",
  "Processed 270+ leads and $24,000 in revenue in eight months",
  "Screencastify, Ed-tech SaaS",
  "Jun 2026 – Aug 2026",
  "AI Intern",
  "Built a proposal generator that cut proposal time from 30 minutes to 5, shipped to production",
  "Built an approval-gated outbound email agent and a dashboard that tracks AI-assistant referral traffic",
  "Mapped 7 workflows across 6 departments in 48 hours and shipped 3 live automation fixes",
  "Pi Sigma Epsilon, Elon Chapter",
  "2026 – Present",
  "Vice President of Student Development (sales and marketing fraternity)",
  "Competed in the UPS Pro-Am Sell-A-Thon sales role-play at the PSE Charlotte Fall Conference (Nov 2026)",
  "Ran fall 2026 rush interviews (34 candidates)",
  "Transfer Ready",
  "Oct 2026 – Present",
  "Sales and Consulting Lead, student startup from Techstars Startup Weekend AI",
  "Run owner interviews to validate a low-cost exit-readiness audit before building software",
  "Elon AI and Emerging Technology Club",
  "Aug 2025 – Present",
  "President",
  "Elon University AI Hub",
  "Feb 2025 – Present",
  "AI Hub Leader and Outreach Team Lead",
  "Sales: Prospecting, discovery, on-site quoting, closing, referral programs, local marketing",
  "Tools: ChatGPT, Claude, n8n, Excel (Microsoft Office Specialist: Excel Associate, Jan 2026), Google Sheets",
  "Languages: Mandarin Chinese (conversational)"
];

test('the PDF is the one this page was written from', () => {
  const now = crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'assets/resume/pierson-norris-resume.pdf'))).digest('hex');
  assert.equal(now, PDF_SHA256, 'the résumé PDF changed: update /resume/ and this list');
});
test('every line of the résumé stands on the page, word for word', () => {
  assert.deepEqual(LINES.filter((l) => !shown.includes(l)), []);
});
test('no phone number and no blank on the page', () => {
  assert.doesNotMatch(text, /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/);
  assert.doesNotMatch(html, /\[\[|\]\]/);
});
