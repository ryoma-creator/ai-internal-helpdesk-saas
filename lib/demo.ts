/**
 * Demo / mock mode helpers.
 *
 * Mock mode is activated when:
 *   MOCK_AI=true   OR   OPENAI_API_KEY is missing.
 *
 * In mock mode the /api/ask route skips the OpenAI chat completion
 * but still performs a real vector search if Supabase + OpenAI
 * embedding credentials are available.
 */

import type { MatchedChunk } from "./types";

// ── Flags (evaluated at request time, not build time) ──

/** True when chat completion should be mocked. */
export function isMockMode(): boolean {
  return (
    process.env.MOCK_AI === "true" || !process.env.OPENAI_API_KEY
  );
}

/** True when we can call OpenAI for embeddings (but may still mock chat). */
export function hasOpenAIKey(): boolean {
  return !!process.env.OPENAI_API_KEY;
}

/** True when Supabase is fully configured. */
export function isSupabaseConfigured(): boolean {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

// ── Mock response patterns ──────────────────

interface MockPattern {
  keywords: string[];
  answer: string;
  sourceContent: string;
}

const MOCK_PATTERNS: MockPattern[] = [
  // ─── IT Support ───
  {
    keywords: ["password", "reset", "パスワード", "リセット", "forgot"],
    answer:
      "To reset your password:\n1. Go to the IT portal at https://it.company.com/reset\n2. Enter your employee email\n3. Click 'Reset Password'\n4. Check your email for the reset link (valid for 30 minutes)\n5. Set a new password (min 12 chars, 1 uppercase, 1 number, 1 symbol)\n\nIf you're locked out, contact IT Support at ext. 4500.",
    sourceContent: "IT Security Policy v3.2 — Section 4: Password Management. All passwords must be at least 12 characters...",
  },
  {
    keywords: ["vpn", "remote", "リモート", "接続", "connect"],
    answer:
      "To connect to the company VPN:\n1. Download GlobalProtect from the IT portal\n2. Enter server address: vpn.company.com\n3. Log in with your corporate credentials + MFA code\n4. Select 'Internal Network' gateway\n\nTroubleshooting: If connection fails, check that your antivirus isn't blocking port 443. Contact IT at ext. 4500 if issues persist.",
    sourceContent: "Remote Access Guide v2.1 — VPN Setup. All remote employees must connect via GlobalProtect VPN...",
  },
  {
    keywords: ["wifi", "wireless", "ネットワーク", "network", "internet"],
    answer:
      "Office WiFi networks:\n- **Corp-Secure**: For company devices (auto-connects with certificate)\n- **Corp-Guest**: For visitors (password: ask reception)\n\nIf Corp-Secure isn't connecting, go to Settings → WiFi → Forget Network → Reconnect. Your device certificate may need renewal — contact IT.",
    sourceContent: "Office Infrastructure Guide — Section 2: Wireless Networks. Two SSIDs are available in all office locations...",
  },
  {
    keywords: ["printer", "print", "プリンター", "印刷"],
    answer:
      "To set up a printer:\n1. Go to Settings → Printers & Scanners\n2. Click 'Add Printer'\n3. Select the printer for your floor (e.g., 'Floor3-HP-Color')\n4. Driver installs automatically\n\nFor print issues, check paper tray and clear any jams. Color printing requires manager approval for jobs over 50 pages.",
    sourceContent: "Office Equipment Policy — Printing. Each floor has one color and one B&W printer available...",
  },
  {
    keywords: ["software", "install", "ソフトウェア", "インストール", "app", "application"],
    answer:
      "To request software installation:\n1. Submit a ticket via the IT portal at https://it.company.com/software\n2. Select the software from the approved list\n3. Your manager will receive an approval request\n4. Once approved, IT will deploy within 24 hours\n\nNote: Only approved software may be installed. For unlisted software, submit a new software evaluation request.",
    sourceContent: "Software Policy v4.0 — Section 1: Approved Software List and Installation Procedures...",
  },
  {
    keywords: ["email", "outlook", "メール", "mail"],
    answer:
      "Email setup:\n- **Desktop**: Outlook is pre-installed on company devices. Sign in with your corporate email.\n- **Mobile**: Download Outlook app → Add account → Enter corporate email → Authenticate with MFA\n\nEmail signature template is available at https://intranet.company.com/signature. All employees must use the standard template.",
    sourceContent: "Communication Policy — Section 3: Email Standards. Corporate email must be used for all business communication...",
  },
  {
    keywords: ["slack", "teams", "chat", "チャット", "message"],
    answer:
      "We use Slack for internal communication:\n- **#general**: Company announcements\n- **#random**: Casual chat\n- **#help-it**: IT support\n- **#help-hr**: HR questions\n\nGuidelines: Keep messages professional, use threads for long discussions, and don't share sensitive data in public channels.",
    sourceContent: "Communication Policy — Section 5: Instant Messaging. Slack is the approved platform for internal messaging...",
  },

  // ─── HR & Benefits ───
  {
    keywords: ["vacation", "holiday", "休暇", "有給", "leave", "time off", "pto"],
    answer:
      "Paid Time Off (PTO) policy:\n- **Annual leave**: 20 days/year (prorated for new hires)\n- **Sick leave**: 10 days/year\n- **Personal days**: 3 days/year\n\nTo request time off:\n1. Submit via HR Portal → Time Off → New Request\n2. Select dates and type\n3. Your manager will approve/deny within 48 hours\n\nRequests for 5+ consecutive days need 2 weeks advance notice.",
    sourceContent: "Employee Handbook v6.0 — Chapter 5: Time Off & Leave Policies. Full-time employees are entitled to...",
  },
  {
    keywords: ["salary", "pay", "給料", "給与", "payroll", "compensation"],
    answer:
      "Payroll information:\n- **Pay day**: 25th of each month (or prior business day if weekend)\n- **Pay stubs**: Available on HR Portal → My Pay\n- **Direct deposit**: Set up via HR Portal → Banking Info\n\nFor salary questions, schedule a meeting with your HR Business Partner. Salary information is confidential and should not be shared with colleagues.",
    sourceContent: "Compensation Policy — Section 2: Payroll Schedule. All employees are paid monthly on the 25th...",
  },
  {
    keywords: ["benefit", "insurance", "health", "保険", "福利厚生", "medical", "dental"],
    answer:
      "Benefits overview:\n- **Health insurance**: Company covers 80% of premiums (employee + family)\n- **Dental**: Full coverage for preventive care, 70% for procedures\n- **Vision**: Annual eye exam covered, $200 frame allowance\n- **Life insurance**: 2x annual salary\n\nOpen enrollment is in November. Changes take effect January 1st. Details at HR Portal → Benefits.",
    sourceContent: "Benefits Guide 2025 — Health & Wellness Benefits. The company offers comprehensive health coverage...",
  },
  {
    keywords: ["onboarding", "new hire", "入社", "新入社員", "first day", "orientation"],
    answer:
      "Welcome! Your onboarding checklist:\n1. **Day 1**: Orientation (9 AM, Room 101), receive laptop & badge\n2. **Week 1**: Complete compliance training on LMS, set up accounts\n3. **Week 2**: Meet your team, attend department overview sessions\n4. **Month 1**: 30-day check-in with your manager\n\nYour onboarding buddy will reach out before your start date. Questions? Contact hr@company.com.",
    sourceContent: "Onboarding Guide — New Employee Checklist. All new hires follow a structured 30-60-90 day plan...",
  },
  {
    keywords: ["remote", "work from home", "wfh", "テレワーク", "在宅", "hybrid"],
    answer:
      "Remote work policy:\n- **Hybrid**: 3 days in-office, 2 days remote per week\n- **Core hours**: 10 AM – 3 PM (must be available)\n- **Equipment**: Company provides laptop, monitor, keyboard\n- **Internet**: $50/month reimbursement for home internet\n\nRemote days must be agreed with your manager. Update your calendar to show your location each day.",
    sourceContent: "Remote Work Policy v2.0 — Hybrid Work Guidelines. Employees may work remotely up to 2 days per week...",
  },
  {
    keywords: ["expense", "reimbursement", "経費", "精算", "receipt"],
    answer:
      "Expense reimbursement process:\n1. Submit via Expense Portal within 30 days of purchase\n2. Attach receipt photo/scan\n3. Select expense category\n4. Manager approves → Finance processes within 2 pay cycles\n\nLimits: Meals ($50/person), Travel (economy class), Hotel ($200/night). Pre-approval required for expenses over $500.",
    sourceContent: "Expense Policy v3.1 — Reimbursement Procedures. All business expenses must be submitted within 30 days...",
  },
  {
    keywords: ["training", "learning", "研修", "トレーニング", "course", "certification"],
    answer:
      "Learning & Development:\n- **LMS**: Access courses at https://learn.company.com\n- **Budget**: $2,000/year per employee for external training\n- **Certifications**: Company pays for job-related certifications\n- **Conference**: 1 conference per year (manager approval required)\n\nTo request training budget, submit via HR Portal → Learning → Budget Request.",
    sourceContent: "L&D Policy — Professional Development. Each employee has an annual learning budget of $2,000...",
  },

  // ─── Company Policy ───
  {
    keywords: ["security", "セキュリティ", "data", "confidential", "情報"],
    answer:
      "Information security policy:\n- Lock your screen when away (Win+L or Cmd+Ctrl+Q)\n- Never share credentials\n- Use company-approved cloud storage only (Google Drive / SharePoint)\n- Report suspicious emails to security@company.com\n- Enable MFA on all accounts\n\nData classification: Public, Internal, Confidential, Restricted. Handle each according to its classification level.",
    sourceContent: "Information Security Policy v5.0 — Data Handling. All employees must complete annual security training...",
  },
  {
    keywords: ["meeting", "room", "会議室", "予約", "book", "calendar"],
    answer:
      "Meeting room booking:\n1. Open Google Calendar → Create Event\n2. Click 'Add rooms' → Select available room\n3. Rooms are first-come-first-served\n\nGuidelines:\n- Release rooms you won't use (15 min before)\n- Max booking: 2 hours\n- Recurring bookings: max 4 weeks ahead\n- Large rooms (10+): require manager approval",
    sourceContent: "Office Guidelines — Meeting Room Policy. Meeting rooms can be booked through Google Calendar...",
  },
  {
    keywords: ["dress", "code", "服装", "attire", "clothes"],
    answer:
      "Dress code: Business casual\n- **Acceptable**: Collared shirts, slacks, blouses, clean jeans, closed-toe shoes\n- **Not acceptable**: Athletic wear, flip-flops, tank tops, ripped jeans\n- **Client meetings**: Business formal (suit/blazer)\n- **Casual Friday**: Relaxed business casual (clean sneakers OK)\n\nWhen in doubt, err on the side of more professional.",
    sourceContent: "Employee Handbook — Section 8: Dress Code & Personal Appearance. The company maintains a business casual...",
  },
  {
    keywords: ["parking", "commute", "駐車場", "通勤", "transport"],
    answer:
      "Commuting benefits:\n- **Parking**: Monthly pass available ($100/month, payroll deduction)\n- **Public transit**: $75/month pre-tax transit benefit\n- **Bike**: Secure bike storage available (register with facilities)\n- **EV charging**: 4 stations in parking garage (first-come-first-served)\n\nRegister for parking at Facilities Portal → Parking.",
    sourceContent: "Office Facilities Guide — Commuting & Parking. Various commuting benefits are available to employees...",
  },
  {
    keywords: ["harassment", "complaint", "ハラスメント", "相談", "report", "ethics"],
    answer:
      "To report a concern:\n- **HR**: Contact your HR Business Partner directly\n- **Ethics hotline**: 1-800-XXX-XXXX (anonymous, 24/7)\n- **Online**: https://ethics.company.com (anonymous option available)\n\nAll reports are investigated confidentially. Retaliation against reporters is strictly prohibited. See the Employee Handbook, Chapter 3: Workplace Conduct.",
    sourceContent: "Code of Conduct — Reporting & Ethics. The company maintains a zero-tolerance policy for harassment...",
  },
  {
    keywords: ["promotion", "career", "昇進", "キャリア", "growth", "performance"],
    answer:
      "Career development process:\n- **Performance reviews**: Bi-annual (June & December)\n- **Promotion cycles**: Annual (March)\n- **Career paths**: Published on HR Portal → Career Framework\n- **1:1s**: Weekly with your manager to discuss progress\n\nTo be considered for promotion: document achievements, get peer feedback, discuss timeline with your manager during review.",
    sourceContent: "Career Development Guide — Promotion & Growth. Promotions are evaluated annually based on performance...",
  },

  // ─── General / Greetings ───
  {
    keywords: ["hello", "hi", "hey", "こんにちは", "はじめまして", "やあ"],
    answer:
      "Hello! I'm the AI Helpdesk assistant. I can help you with:\n- 🖥️ IT support (passwords, VPN, software)\n- 📋 HR questions (vacation, benefits, payroll)\n- 📖 Company policies (security, dress code, expenses)\n- 🏢 Office info (meeting rooms, parking, facilities)\n\nJust ask your question and I'll find the answer from our internal documents!",
    sourceContent: "AI Helpdesk User Guide — Getting Started. The AI Helpdesk can answer questions about IT, HR, and company policies...",
  },
  {
    keywords: ["help", "what can you", "何ができる", "使い方", "how to use"],
    answer:
      "I can answer questions about:\n1. **IT Support**: Password resets, VPN, WiFi, printers, software\n2. **HR & Benefits**: PTO, salary, insurance, onboarding\n3. **Policies**: Security, expenses, remote work, dress code\n4. **Office**: Meeting rooms, parking, facilities\n\nTip: Ask specific questions for the best results. Example: 'How do I reset my password?' or 'What's the PTO policy?'",
    sourceContent: "AI Helpdesk Documentation — Supported Topics. The helpdesk covers IT, HR, and general company questions...",
  },
  {
    keywords: ["thank", "thanks", "ありがとう", "助かった"],
    answer: "You're welcome! If you have any other questions, feel free to ask. I'm here to help! 😊",
    sourceContent: "AI Helpdesk — General Responses.",
  },
  {
    keywords: ["who are you", "あなたは誰", "自己紹介", "about"],
    answer:
      "I'm the AI Helpdesk assistant, powered by RAG (Retrieval-Augmented Generation). I search through uploaded company documents to find accurate answers to your questions.\n\nI can only answer based on documents that have been uploaded. If I don't have the information, I'll let you know!",
    sourceContent: "AI Helpdesk Technical Overview — Architecture. The system uses vector similarity search and LLM...",
  },

  // ─── Facilities ───
  {
    keywords: ["food", "lunch", "cafeteria", "ランチ", "食堂", "kitchen", "snack"],
    answer:
      "Office food & kitchen:\n- **Cafeteria**: Open 11:30 AM – 1:30 PM (2F). Daily menu posted on Slack #lunch\n- **Kitchen**: Free coffee, tea, and snacks on each floor\n- **Vending machines**: Drinks & snacks near elevators\n- **Meal allowance**: $15/day when working late (after 8 PM, receipt required)\n\nPlease keep the kitchen clean and wash your dishes!",
    sourceContent: "Office Facilities Guide — Food & Beverages. The company cafeteria serves lunch daily...",
  },
  {
    keywords: ["emergency", "fire", "earthquake", "緊急", "避難", "fire drill", "safety"],
    answer:
      "Emergency procedures:\n- **Fire**: Follow exit signs, use stairs (not elevators), gather at Assembly Point A\n- **Earthquake**: Drop, Cover, Hold. After shaking stops, evacuate if needed\n- **Medical**: Call ext. 9999 for on-site first aid, 911 for ambulance\n- **Security incident**: Call Security at ext. 5000\n\nEmergency exits are marked on every floor. Fire drills are quarterly.",
    sourceContent: "Emergency Response Plan v2.0 — Evacuation Procedures. All employees must be familiar with emergency exits...",
  },
  {
    keywords: ["phone", "extension", "電話", "内線", "contact", "directory"],
    answer:
      "Key contacts:\n- **IT Help Desk**: ext. 4500 / it@company.com\n- **HR**: ext. 3000 / hr@company.com\n- **Facilities**: ext. 5500 / facilities@company.com\n- **Security**: ext. 5000 (24/7)\n- **Reception**: ext. 0\n\nFull employee directory: https://intranet.company.com/directory",
    sourceContent: "Company Directory — Key Contact Numbers. For immediate assistance, use the following extensions...",
  },
];

// ── Matching logic ──────────────────────────

const FALLBACK_ANSWER =
  "I don't have specific information about that in my current documents. Here are some topics I can help with:\n\n- 🖥️ IT: passwords, VPN, WiFi, printers, software, email\n- 📋 HR: vacation/PTO, salary, benefits, onboarding, expenses\n- 📖 Policy: security, dress code, remote work, ethics\n- 🏢 Office: meeting rooms, parking, food, emergency contacts\n\nTry asking about one of these topics!";

/**
 * Find a mock response matching the user's question.
 * Returns a realistic helpdesk answer with fake sources.
 */
export function getMockResponse(question: string): {
  answer: string;
  sources: MatchedChunk[];
} {
  const q = question.toLowerCase();

  // Find the best matching pattern
  let bestMatch: MockPattern | null = null;
  let bestScore = 0;

  for (const pattern of MOCK_PATTERNS) {
    const score = pattern.keywords.filter((kw) =>
      q.includes(kw.toLowerCase()),
    ).length;

    if (score > bestScore) {
      bestScore = score;
      bestMatch = pattern;
    }
  }

  if (bestMatch && bestScore > 0) {
    return {
      answer: bestMatch.answer,
      sources: [
        {
          id: crypto.randomUUID(),
          document_id: crypto.randomUUID(),
          content: bestMatch.sourceContent,
          similarity: 0.92 + Math.random() * 0.06, // 0.92–0.98
        },
        {
          id: crypto.randomUUID(),
          document_id: crypto.randomUUID(),
          content: `Related policy document excerpt: ${bestMatch.sourceContent.slice(0, 80)}...`,
          similarity: 0.78 + Math.random() * 0.1, // 0.78–0.88
        },
      ],
    };
  }

  return {
    answer: FALLBACK_ANSWER,
    sources: [],
  };
}

/**
 * Generate a mock chat-completion answer.
 *
 * If real `sources` are provided (from vector search), the answer
 * references them so the UI looks realistic.
 * Otherwise the keyword matcher (`getMockResponse`) is used.
 */
export function generateMockAnswer(
  question: string,
  sources: MatchedChunk[],
): string {
  // If we have real sources from vector search, build an answer from them
  if (sources.length > 0) {
    const snippets = sources
      .slice(0, 3)
      .map(
        (s, i) =>
          `[Source ${i + 1}] ${s.content.slice(0, 120).replace(/\n/g, " ")}…`,
      )
      .join("\n");

    return (
      `Based on the uploaded documents, here is what I found:\n\n` +
      `${snippets}\n\n` +
      `_(This is a **mock** answer. Set \`MOCK_AI=false\` and provide an \`OPENAI_API_KEY\` to get real AI-generated answers.)_`
    );
  }

  // No sources — use the keyword matcher
  const mock = getMockResponse(question);
  return mock.answer;
}

/**
 * Mock upload response for demo mode.
 */
export function getMockUploadResult(filename: string) {
  return {
    success: true as const,
    documentId: crypto.randomUUID(),
    chunksCreated: Math.floor(Math.random() * 15) + 5, // 5–19
  };
}
