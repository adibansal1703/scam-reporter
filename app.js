// APP: connects the page to the engine. Reads the text box, shows the result.
(function () {
  const { analyse } = globalThis.JobEngine;
  const byId = (id) => document.getElementById(id);
  const box = byId("message");
  const result = byId("result");

  const HEADINGS = {
    high: ["High risk", "Strong warning signs found. Don't pay or share documents until you have verified this offer independently."],
    medium: ["Medium risk", "Some warning signs found. Verify the employer before going further."],
    low: ["Low risk signs", "Few or no known warning signs found. This does not mean the offer is safe, so still verify it."],
  };

  const SAMPLES = {
    scam: "Congratulations! You are selected at TCS. No interview required, direct joining. Pay Rs. 2,500 refundable security deposit within 2 hours or offer will be cancelled. Send your Aadhaar and PAN card on WhatsApp. Contact: hr.tcs@tcs-careers-india.com",
    mixed: "Hi, we found your profile on a job portal. We are hiring a data entry executive, work from home, salary Rs 18,000 per month. Please send your resume to brightpathhiring@gmail.com or message us on WhatsApp for interview timing.",
    normal: "Dear candidate, thank you for applying for the Graduate Analyst role. Your technical interview is scheduled for Tuesday at 11 am. You can confirm or reschedule through the careers portal where you applied. We never charge any fee at any stage of hiring.",
  };

  // textContent (never innerHTML) means pasted text can't run as code.
  function make(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  // On GitHub Pages the address is user.github.io/repo, so we can work out
  // the project's issue page. Elsewhere, no link is shown.
  function reportLink() {
    const user = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    const repo = location.pathname.split("/")[1];
    if (!user || !repo || repo.endsWith(".html")) return null;
    const link = make("a", "Report a wrong result");
    link.href = `https://github.com/${user[1]}/${repo}/issues/new?template=wrong-result.yml`;
    return link;
  }

  function showResult() {
    const message = box.value.trim();
    result.replaceChildren();
    if (message.length < 30) {
      result.append(make("p", "Paste the full message first. A few words are not enough to check."));
      result.focus();
      return;
    }
    const { level, flags } = analyse(message);

    const verdict = make("div", "", "verdict " + level);
    verdict.append(make("h2", HEADINGS[level][0]), make("p", HEADINGS[level][1]));
    result.append(verdict);

    if (flags.length) {
      result.append(make("h2", flags.length === 1 ? "1 warning sign" : `${flags.length} warning signs`));
      for (const flag of flags) {
        const item = make("div", "", "flag");
        item.append(
          make("h3", flag.title), make("p", flag.why), make("q", flag.quote),
          make("p", `Likelihood ${flag.likelihood} × impact ${flag.impact} = ${flag.score}`, "mute"));
        result.append(item);
      }
    }

    const steps = [
      "Find the company's official website yourself. Don't use links or numbers from the message.",
      "Check that the job is on its careers page, or ask its official HR contact to confirm.",
      "Don't pay, and don't share OTPs, PINs or identity documents while checking.",
    ];
    if (level !== "low") steps.push("If you have already lost money in India, call 1930 immediately and report it at cybercrime.gov.in.");
    const list = make("ul");
    steps.forEach((step) => list.append(make("li", step)));
    result.append(make("h2", "What to do next"), list);

    const link = reportLink();
    if (link) result.append(link);

    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: "start" });
  }

  byId("check").addEventListener("click", showResult);
  byId("clear").addEventListener("click", () => {
    box.value = "";
    result.replaceChildren();
    box.focus();
  });
  document.querySelectorAll("[data-sample]").forEach((button) =>
    button.addEventListener("click", () => {
      box.value = SAMPLES[button.dataset.sample];
      showResult();
    }));

  // index.html#sample=scam opens with an example, useful for demos.
  const sample = new URLSearchParams(location.hash.slice(1)).get("sample");
  if (sample && Object.hasOwn(SAMPLES, sample)) {
    box.value = SAMPLES[sample];
    showResult();
  }
})();
