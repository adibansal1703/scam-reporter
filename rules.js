// RULES: what the checker looks for. No decisions are made in this file.
// Each rule has:
//   id         short name used in tests
//   likelihood how strongly this sign suggests a scam (1-5)
//   impact     how badly the person could be hurt (1-5)
//   title/why  what the user reads
//   patterns   text patterns that trigger the rule
//   unless     optional patterns that cancel a match (to avoid false alarms)
(function () {
  // An amount of money: "Rs 2,500", "₹2k", "500 rupees"
  const MONEY = String.raw`(?:(?:rs|inr|₹)\s*\d[\d,]{0,12}(?:\.\d+)?\s*k?|\d[\d,]{0,12}\s*(?:rs|inr|rupees|\/-))`;

  // "We never charge...", "no registration fee", "do not share your OTP"
  const DENIAL = /\b(?:never|do(?:es)? not|don't|doesn't|will not|won't)\s+(?:ever\s+)?(?:charge|ask|collect|require|demand|request|share|send|give|provide|tell|enter|pay|transfer|deposit)|\bno\s+(?:\w+\s+){0,2}(?:fees?|charges|deposit|payment)\b|free of (?:cost|charge)/i;

  // The employer paying the candidate: "we pay", "Rs 25,000 per month"
  const PAYOUT = new RegExp(String.raw`\b(?:we|company|client|employer)\s+(?:will\s+|shall\s+)?(?:pay|transfer|deposit|send)|${MONEY}\s*(?:per|a|every|each|\/)\s*(?:month|year|annum|day|week|hour)|${MONEY}\s*(?:monthly|pm|lpa|stipend|salary)\b|\bpay\s*(?::|is\b|range|scale)`, "i");

  const RULES = [
    {
      id: "fee", likelihood: 5, impact: 5,
      title: "Asks you to pay",
      why: "Being asked to pay for registration, training, a laptop or an offer letter is one of the strongest scam signs. One exception: official government exams can charge an application fee on their own website.",
      patterns: [
        /\b(?:registration|processing|security|training|joining|application|verification|documentation|laptop|onboarding|refundable|interview)\s+(?:\w+\s+)?(?:fees?|deposit|charges?|amount|payment)\b/i,
        new RegExp(String.raw`\b(?:pay|deposit|transfer|send)\b[^.!?]{0,30}${MONEY}`, "i"),
        new RegExp(String.raw`${MONEY}[^.!?]{0,30}\b(?:jama|bhej\w*|transfer|pay)\b(?!\s+(?:nahi|mat|na)\b)`, "i"),
      ],
      unless: [DENIAL, PAYOUT],
    },
    {
      id: "secret", likelihood: 4, impact: 5,
      title: "Asks for an OTP, PIN or bank login",
      why: "No employer needs these. Sharing them can empty your account.",
      patterns: [
        /\b(?:share|send|provide|give|tell|enter|confirm)\b[^.!?]{0,40}\b(?:otp|upi pin|atm pin|cvv|net ?banking password|card number)\b/i,
        /\b(?:otp|upi pin|atm pin)\b[^.!?]{0,20}\b(?:bhej\w*|batao|bataiye|dijiye)\b(?!\s+(?:nahi|mat|na)\b)/i,
      ],
      unless: [DENIAL],
    },
    {
      id: "task", likelihood: 5, impact: 4,
      title: "Looks like a paid-task scheme",
      why: "Earning by liking videos or rating products often leads to requests for your own money.",
      patterns: [
        /\b(?:like|subscribe|rate|review)\w*\b[^.!?]{0,40}\b(?:youtube|videos?|channels?|hotels?|products?|google maps)\b[^.!?]{0,60}\b(?:earn|paid|daily|per task)\b/i,
        /\b(?:earn|paid)\b[^.!?]{0,50}\b(?:per (?:task|like|review)|liking|rating)\b/i,
        /\bprepaid tasks?\b/i,
      ],
    },
    {
      id: "nointerview", likelihood: 4, impact: 3,
      title: "Offers a job without an interview",
      why: "Genuine employers normally assess you before making an offer.",
      patterns: [
        /\b(?:no|without(?: any)?)\s+interview\b(?!\s+(?:fees?|charges?))/i,
        /\b(?:direct|instant|guaranteed|100%)\s+(?:joining|selection|job|placement|offer)\b/i,
      ],
    },
    {
      id: "documents", likelihood: 3, impact: 4,
      title: "Asks for identity or bank documents early",
      why: "Share these only after you have verified the employer and accepted an offer.",
      patterns: [/\b(?:send|share|submit|whatsapp|provide)\b[^.!?]{0,50}\b(?:aadhaa?r|pan card|passbook|bank (?:details|account))\b/i],
      unless: [DENIAL],
    },
    {
      id: "hurry", likelihood: 3, impact: 3,
      title: "Pressures you to act quickly",
      why: "Urgency is used to stop you checking. A genuine recruiter can wait while you verify.",
      patterns: [
        /\b(?:within|in)\s+(?:the\s+)?(?:next\s+)?\d+\s*(?:hours?|hrs?|minutes?|mins?)\b/i,
        /\b(?:only|last|limited)\s+(?:\d+\s+|few\s+)?(?:seats?|slots?|vacanc(?:y|ies))\b/i,
        /\b(?:act now|urgent(?:ly)? (?:pay|confirm|reply)|offer (?:will be )?cancel+ed)\b/i,
      ],
      unless: [/\bwe(?:'ll| will| shall)\b|\binterview (?:is|will|lasts)\b/i],
    },
    {
      id: "easymoney", likelihood: 3, impact: 3,
      title: "Promises unusually easy money",
      why: "High daily pay for little work or no skills is a common lure.",
      patterns: [
        new RegExp(String.raw`\bearn\b[^.!?]{0,30}${MONEY}[^.!?]{0,25}\b(?:daily|per day|a day|weekly|per week)\b`, "i"),
        /\b(?:easy money|no (?:skills?|experience) (?:needed|required)[^.!?]{0,40}(?:earn|salary))\b/i,
      ],
    },
    {
      id: "shortlink", likelihood: 3, impact: 3,
      title: "Uses a shortened link",
      why: "Short links hide where you will end up. Ask for the full address, or find the page yourself.",
      patterns: [/\b(?:bit\.ly|tinyurl\.com|cutt\.ly|rb\.gy|is\.gd)\//i],
    },
    {
      id: "chat", likelihood: 2, impact: 2,
      title: "Moves the process to WhatsApp or Telegram",
      why: "Some genuine recruiters use chat, so this is minor on its own. Confirm through an official channel.",
      patterns: [/\b(?:whatsapp|telegram)\b/i, /\b(?:wa\.me|t\.me)\//i],
    },
  ];

  // These two need more than a text pattern, so engine.js checks them.
  const PERSONAL_EMAIL = {
    id: "email", likelihood: 3, impact: 3,
    title: "Uses a personal email address",
    why: "Larger companies normally write from their own domain. Small firms may not, so verify.",
  };
  const LOOKALIKE = {
    id: "lookalike", likelihood: 4, impact: 5,
    title: "Web address may imitate a known company",
    why: "It uses a known company's name but is not on this tool's short list of that company's domains. Find the careers page yourself and compare.",
  };

  const PERSONAL_DOMAINS = ["gmail.com", "yahoo.com", "yahoo.in", "yahoo.co.in", "outlook.com", "hotmail.com", "rediffmail.com", "protonmail.com", "proton.me"];

  // Company name -> domains we recognise. Review this list monthly (risk R5).
  const COMPANY_DOMAINS = {
    tcs: ["tcs.com"],
    infosys: ["infosys.com", "infosysbpm.com"],
    wipro: ["wipro.com"],
    accenture: ["accenture.com"],
    cognizant: ["cognizant.com"],
    deloitte: ["deloitte.com"],
    capgemini: ["capgemini.com"],
    hcltech: ["hcltech.com"],
    techmahindra: ["techmahindra.com"],
    amazon: ["amazon.com", "amazon.in", "amazon.jobs"],
    google: ["google.com"],
    microsoft: ["microsoft.com"],
    flipkart: ["flipkart.com", "flipkartcareers.com"],
    ibm: ["ibm.com"],
  };

  globalThis.JobRules = { RULES, PERSONAL_EMAIL, LOOKALIKE, PERSONAL_DOMAINS, COMPANY_DOMAINS };
})();
