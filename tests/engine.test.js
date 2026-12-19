// Run all tests with: node --test
const test = require("node:test");
const assert = require("node:assert");
require("../rules.js");
require("../engine.js");
const { analyse } = globalThis.JobEngine;

// [name, message, expected level]
const CASES = [
  // Scams that must be caught
  ["laptop deposit", "Training starts Monday. A laptop deposit of ₹15,000 is needed before joining.", "high"],
  ["paid tasks", "Part time work! Like YouTube videos and earn Rs 3000 daily from home.", "high"],
  ["OTP request", "To complete verification please share the OTP you received with our HR team.", "high"],
  ["denial then real fee", "There is no interview fee, but you must pay Rs 999 for the ID card.", "high"],
  ["denial in another sentence", "We never charge candidates. Please transfer Rs 1,200 for your gate pass.", "high"],
  ["amount written as 2k", "Please send ₹2k to block your seat for the role.", "high"],
  ["Hinglish fee", "Aapka selection ho gaya hai, joining ke liye 2000 rupees jama karein aaj hi.", "high"],
  ["Hinglish OTP", "Aapke number par code aaya hoga, woh OTP bhejo jaldi.", "high"],
  ["lookalike link", "Your offer is ready, download it at https://infosyscareers-hr.com/offer today.", "high"],
  ["lookalike without https", "Complete your joining form at tcs-careers.in/apply before Friday.", "high"],
  ["official name inside fake domain", "Open https://careers.tcs.com.joining-hr.com to accept your offer.", "high"],
  // Unclear offers
  ["gmail and WhatsApp", "We are hiring. Send your resume to brightpath@gmail.com or message us on WhatsApp.", "medium"],
  ["short link", "We are hiring graduates. Apply using bit.ly/apply-now and we will call you.", "medium"],
  // Genuine messages that must not be flagged as risky
  ["fee denial", "Our company does not charge any registration fee. Interview is on Friday.", "low"],
  ["OTP warning", "Never share your OTP with anyone. Your interview is on Friday.", "low"],
  ["monthly salary", "For this internship we pay Rs 25,000 per month. Interview is on Friday.", "low"],
  ["pay heading", "Role: Junior Analyst. Pay: Rs 30,000 per month. Location: Pune.", "low"],
  ["recruiter reply time", "Thank you for your interview. We will get back to you within 48 hours.", "low"],
  ["official domain", "Questions? Write to careers@tcs.com or see https://www.tcs.com/careers", "low"],
  ["Hinglish fee denial", "Interview Friday ko hai. Kisi ko bhi 500 rupees jama nahi karna hai.", "low"],
  ["WhatsApp alone", "Your interview is on Friday at 10 am. Message us on WhatsApp for directions.", "low"],
];
for (const [name, message, expected] of CASES) {
  test(name, () => {
    const result = analyse(message);
    assert.equal(result.level, expected, JSON.stringify(result.flags.map((f) => f.id)));
  });
}

test("each score is likelihood x impact, and the total adds up", () => {
  const { flags, total } = analyse("Pay Rs 500 within 2 hours. Contact me on Telegram or a@gmail.com.");
  assert.ok(flags.length >= 4);
  for (const f of flags) assert.equal(f.score, f.likelihood * f.impact);
  assert.equal(total, flags.reduce((s, f) => s + f.score, 0));
});

test("the longest allowed message is handled quickly", () => {
  for (const chunk of ["send rs 1", "a", "a.", "1,", "pay "]) {
    const start = performance.now();
    analyse(chunk.repeat(20000).slice(0, 20000));
    assert.ok(performance.now() - start < 3000, chunk);
  }
});
