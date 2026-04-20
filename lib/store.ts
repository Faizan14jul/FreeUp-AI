// In-memory store (in production, use a database)
export interface Niche {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon: string;
}

export interface Workflow {
  id: string;
  title: string;
  slug: string;
  nicheId: string;
  description: string;
  thumbnail: string;
  tools: string[];
  steps: string[];
  prompt: string;
  exampleInput: string;
  exampleOutput: string;
  tips: string[];
  published: boolean;
  createdAt: string;
  views: number;
}

export interface SiteStats {
  totalWorkflows: number;
  totalPrompts: number;
  totalVisitors: number;
  recentVisits: { date: string; count: number }[];
}

// Default niches
export const defaultNiches: Niche[] = [
  { id: "1", name: "Business", slug: "business", color: "#3B82F6", icon: "💼" },
  { id: "2", name: "Creators", slug: "creators", color: "#8B5CF6", icon: "🎬" },
  { id: "3", name: "Students", slug: "students", color: "#10B981", icon: "📚" },
  { id: "4", name: "Freelancers", slug: "freelancers", color: "#F59E0B", icon: "💻" },
  { id: "5", name: "Daily Life", slug: "daily-life", color: "#EF4444", icon: "🌟" },
];

// Default workflows
export const defaultWorkflows: Workflow[] = [
  {
    id: "1",
    title: "Meeting Minutes in 60 Seconds",
    slug: "meeting-minutes-60-seconds",
    nicheId: "1",
    description: "Turn messy meeting notes into summary, decisions, and action items instantly.",
    thumbnail: "",
    tools: ["ChatGPT (free tier)", "Google Docs or Notion", "Your meeting notes"],
    steps: [
      "After your meeting, copy your rough notes or transcript.",
      "Open ChatGPT (free) and paste the prompt below.",
      "Replace [placeholders] with your meeting details.",
      "Hit generate and review the structured output.",
      "Copy to Google Docs or Notion and share with your team."
    ],
    prompt: `You are an expert meeting assistant. I will give you rough meeting notes and you will produce a clean, structured meeting summary.

Format your response exactly like this:

## Meeting Summary
[2-3 sentence overview of what was discussed]

## Key Decisions
- [Decision 1]
- [Decision 2]
- [Decision 3]

## Action Items
| Task | Owner | Deadline |
|------|-------|----------|
| [Task 1] | [Person] | [Date] |
| [Task 2] | [Person] | [Date] |

## Next Steps
[What happens next, next meeting date if mentioned]

Here are my meeting notes:
[PASTE YOUR NOTES HERE]`,
    exampleInput: "Discussed Q3 budget. John said marketing needs more spend. Sarah disagreed. Agreed to review numbers by Friday. Also talked about new hire - starting next Monday.",
    exampleOutput: "## Meeting Summary\nThe team reviewed Q3 budget allocations with a focus on marketing spend. A decision was reached to review the financial data before committing...\n\n## Action Items\n| Review Q3 numbers | Sarah | Friday |",
    tips: [
      "Use at least 5-10 bullet points of notes for better summaries",
      "Say 'regenerate with more concise bullets' if output is too long",
      "Include attendee names in your notes for better action item attribution",
      "Works best with rough notes - no need to clean them up first"
    ],
    published: true,
    createdAt: "2024-01-15",
    views: 1243
  },
  {
    id: "2",
    title: "Cold Email Generator for Freelancers",
    slug: "cold-email-freelancers",
    nicheId: "4",
    description: "Land more clients with structured, personalized outreach emails.",
    thumbnail: "",
    tools: ["ChatGPT (free tier)", "Gmail or any email client", "LinkedIn for prospect research"],
    steps: [
      "Research your prospect on LinkedIn - note their role and company.",
      "Identify one specific problem your service can solve for them.",
      "Open ChatGPT and paste the prompt below.",
      "Fill in the placeholders with your details.",
      "Review, personalize the first line, and send."
    ],
    prompt: `You are a B2B copywriter who specializes in cold emails that get replies. Write a cold email for a freelancer reaching out to a potential client.

Details:
- Freelancer service: [YOUR SERVICE - e.g., web design, copywriting, video editing]
- Target company: [COMPANY NAME]
- Target person role: [THEIR ROLE]
- One specific problem to address: [PROBLEM YOU SOLVE FOR THEM]
- Your best result/case study: [BRIEF RESULT - e.g., "helped X company increase Y by Z%"]

Requirements:
- Subject line: curiosity-driven, under 8 words
- Opening: reference something specific about them (not generic)
- Body: 3-4 sentences max, focus on THEIR problem
- CTA: ask for a specific small commitment (15-min call, quick question)
- Tone: confident but not pushy, conversational

Write the complete email including subject line.`,
    exampleInput: "Service: Logo design. Company: TechStartup Inc. Role: Marketing Manager. Problem: Their current logo looks outdated. Result: Helped 3 startups increase brand recognition by 40%.",
    exampleOutput: "Subject: Quick question about TechStartup's branding\n\nHi [Name], noticed TechStartup just launched your new product line - congrats! I work with early-stage startups on brand identity...",
    tips: [
      "Always personalize the opening line manually - AI gives you the structure",
      "Send at 9am or 2pm local time for higher open rates",
      "Follow up once after 3 days if no reply",
      "Test 2-3 variations of subject lines"
    ],
    published: true,
    createdAt: "2024-01-16",
    views: 987
  },
  {
    id: "3",
    title: "YouTube Video Script for Tech Reviewers",
    slug: "youtube-script-tech-review",
    nicheId: "2",
    description: "Full script with intro, hooks, and sections for engaging tech review videos.",
    thumbnail: "",
    tools: ["ChatGPT (free tier)", "YouTube Studio", "Your product research notes"],
    steps: [
      "Gather your product specs and key talking points.",
      "Decide your target audience (beginners vs enthusiasts).",
      "Open ChatGPT and paste the prompt below.",
      "Replace placeholders and generate your script.",
      "Record using the script as a guide, not word-for-word."
    ],
    prompt: `You are a YouTube scriptwriter specializing in tech review content. Write a complete video script for a tech product review.

Product details:
- Product name: [PRODUCT NAME]
- Product category: [e.g., smartphone, laptop, earbuds]
- Target audience: [e.g., budget buyers, gamers, professionals]
- Key strengths: [LIST 3 STRENGTHS]
- Key weaknesses: [LIST 2 WEAKNESSES]
- Price: [PRICE]
- Who should buy it: [TARGET BUYER]

Script format:
1. HOOK (0-15 sec): Bold opening statement or question
2. INTRO (15-45 sec): Who you are, what you're reviewing
3. OVERVIEW (45 sec - 2 min): Quick specs and first impressions
4. DEEP DIVE (2-6 min): 3 main sections - performance, design, value
5. PROS & CONS (6-7 min): Honest breakdown
6. VERDICT (7-8 min): Who should/shouldn't buy this
7. OUTRO (8-8:30 min): Like, subscribe, comment CTA

Include [B-ROLL CUE] markers and [ON-SCREEN TEXT] suggestions throughout.`,
    exampleInput: "Product: Sony WH-1000XM5. Category: Headphones. Audience: Remote workers. Strengths: Best ANC, comfort, call quality. Weaknesses: Expensive, no 3.5mm when folded. Price: $349.",
    exampleOutput: "HOOK: 'What if I told you these headphones might make your coworkers think you're in a quiet office - even when you're at a coffee shop?' [Show ANC demo B-ROLL]...",
    tips: [
      "Use the script as a guide - speak naturally, don't read word for word",
      "Add your personal opinion markers - AI gives structure, you add soul",
      "Generate 3 different hooks and pick the best one",
      "Ask ChatGPT to 'make it more conversational' if it sounds stiff"
    ],
    published: true,
    createdAt: "2024-01-17",
    views: 756
  },
  {
    id: "4",
    title: "Study Notes Simplifier",
    slug: "study-notes-simplifier",
    nicheId: "3",
    description: "Turn dense textbook paragraphs into bullet-point summaries and flashcards.",
    thumbnail: "",
    tools: ["ChatGPT (free tier)", "Notion or Google Docs", "Your textbook or notes"],
    steps: [
      "Copy the dense paragraph or chapter section you need to study.",
      "Open ChatGPT and paste the prompt below.",
      "Paste your text where indicated.",
      "Review the simplified notes and flashcards.",
      "Save to Notion or print for offline study."
    ],
    prompt: `You are an expert tutor and study coach. Simplify the following academic text into clear, memorable study material.

For the text I provide, create:

## Simple Summary
[Explain the main concept in 2-3 sentences a 16-year-old could understand]

## Key Points
- [Most important point 1]
- [Most important point 2]
- [Most important point 3]
- [Most important point 4]
- [Most important point 5]

## Flashcards (Q&A Format)
Q: [Question 1]
A: [Answer 1]

Q: [Question 2]
A: [Answer 2]

Q: [Question 3]
A: [Answer 3]

## Memory Trick
[One analogy, acronym, or story to remember the main concept]

Here is the text to simplify:
[PASTE YOUR TEXT HERE]`,
    exampleInput: "Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize nutrients from carbon dioxide and water...",
    exampleOutput: "## Simple Summary\nPlants make their own food using sunlight, like a solar-powered kitchen. They take in CO2 and water, and produce glucose (sugar) and oxygen...\n\nFlashcard Q: What are the inputs of photosynthesis? A: CO2, water, and sunlight",
    tips: [
      "Works best with 1-3 paragraphs at a time, not entire chapters",
      "Ask to 'focus on exam-relevant points' for test prep",
      "Request '10 flashcards instead of 3' for deeper study",
      "Use 'explain this like I'm 10' for very complex topics"
    ],
    published: true,
    createdAt: "2024-01-18",
    views: 1456
  },
  {
    id: "5",
    title: "Instagram Reel Ideas for Coaches",
    slug: "instagram-reel-ideas-coaches",
    nicheId: "2",
    description: "10 hooks and captions tailored to your coaching niche for maximum engagement.",
    thumbnail: "",
    tools: ["ChatGPT (free tier)", "Instagram", "Canva (free) for visuals"],
    steps: [
      "Define your coaching niche and target audience.",
      "List 3 common struggles your clients face.",
      "Open ChatGPT and paste the prompt below.",
      "Review all 10 ideas and pick your top 3.",
      "Film the content and use the captions as-is or adapt them."
    ],
    prompt: `You are a social media strategist specializing in coaching businesses on Instagram. Generate 10 Reel ideas with hooks and captions.

My coaching details:
- Niche: [YOUR NICHE - e.g., fitness, business, mindset, relationships]
- Target audience: [WHO YOU HELP - e.g., busy moms, early entrepreneurs, men 30-45]
- Main transformation: [WHAT RESULT YOU DELIVER]
- Common client struggles: [3 PAIN POINTS]

For each of the 10 ideas, provide:
REEL #[N]
Hook (first 3 seconds): [ATTENTION-GRABBING OPENING LINE]
Content angle: [1 sentence on what the reel covers]
Caption: [2-3 sentence caption with CTA]
Hashtag suggestion: [5 relevant hashtags]

Mix these formats: tutorial, mistake, hot take, story, transformation, list, myth-bust.`,
    exampleInput: "Niche: Fitness coaching. Audience: Busy moms aged 30-45. Transformation: Lose 20 lbs without giving up family time. Struggles: No time, low energy, guilt about self-care.",
    exampleOutput: "REEL #1\nHook: 'You don't need 2 hours at the gym. You need this 15-minute routine'\nContent: Show a quick HIIT workout that can be done at home while kids are nearby...",
    tips: [
      "Pick a mix of 'educational' and 'relatable' content from the 10 ideas",
      "Batch film 3-5 reels in one session using this list",
      "The hook is the most important part - spend extra time on delivery",
      "Ask to 'generate 10 more in a different style' if you want variety"
    ],
    published: true,
    createdAt: "2024-01-19",
    views: 892
  }
];

// ✅ SIMPLE VISITOR COUNTER (In-Memory)
// Note: Ye server restart hone tak kaam karega

let visitorCount = 8432; // Starting count

// Fake daily data for graph (development ke liye)
let dailyVisits = [
  { date: "Apr 13", count: 234 },
  { date: "Apr 14", count: 312 },
  { date: "Apr 15", count: 289 },
  { date: "Apr 16", count: 445 },
  { date: "Apr 17", count: 398 },
  { date: "Apr 18", count: 521 },
  { date: "Apr 19", count: 467 },
];

// ✅ Total visitors return karein
export function getVisitorCount() {
  return visitorCount;
}

// ✅ Daily visits return karein
export function getDailyVisits() {
  return dailyVisits;
}

// ✅ Naya visitor add karein (Real-time increment)
export function incrementVisitor() {
  visitorCount++;
  
  // Aaj ki date ke liye count update karein
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const todayIndex = dailyVisits.findIndex(d => d.date === today);
  
  if (todayIndex !== -1) {
    dailyVisits[todayIndex].count++;
  } else {
    // Agar nayi date hai, to purani hata kar nayi add karein
    dailyVisits.shift(); // Pehli date hata dein
    dailyVisits.push({ date: today, count: 1 }); // Nayi date add karein
  }
  
  return visitorCount;
}