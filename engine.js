// ENGINE: takes a message, applies the rules, returns a risk level with reasons.
// It never touches the page, so it can be tested on its own.
(function () {
  const { RULES, PERSONAL_EMAIL, LOOKALIKE, PERSONAL_DOMAINS, COMPANY_DOMAINS } = globalThis.JobRules;

  // Step 1: split the message into small parts, so "we never charge a fee"
  // in one sentence cannot cancel a fee request in another.
  function splitIntoParts(message) {
    return message
      .replace(/[’‘]/g, "'")
      .replace(/\b(rs)\.\s*/gi, "$1 ") // "Rs. 500" should not end a sentence
      .split(/(?<=[.!?])\s+|\n+|;\s*|,\s+|\s+\bbut\b\s+/i)
      .map((part) => part.trim())
      .filter(Boolean);
  }

  // Step 2: turn a matched rule into a warning sign with a score.
  function makeFlag(rule, quote) {
    return {
      id: rule.id, title: rule.title, why: rule.why,
      likelihood: rule.likelihood, impact: rule.impact,
      score: rule.likelihood * rule.impact,
      quote: quote.length > 160 ? quote.slice(0, 157) + "..." : quote,
    };
  }

  // The {1,63} style limits stop very long, odd text from freezing the page.
  function findEmailDomains(message) {
    return [...message.matchAll(/[\w.+-]{1,64}@([a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63}){1,8})/gi)]
      .map((m) => ({ text: m[0], domain: m[1].toLowerCase() }));
  }

  function findWebDomains(message) {
    const full = /(?:https?:\/\/|\bwww\.)([a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63}){1,8})/gi;
    const bare = /\b([a-z0-9-]{1,63}(?:\.[a-z0-9-]{1,63}){0,8}\.(?:com|in|org|net|co|jobs|online|site|xyz|info|top|shop|live|work))\b/gi;
    return [...message.matchAll(full), ...message.matchAll(bare)]
      .map((m) => ({ text: m[0], domain: m[1].toLowerCase() }));
  }

  // "tcs-careers.com" uses the name "tcs" but is not tcs.com or a part of it.
  function imitatesCompany(domain) {
    return Object.keys(COMPANY_DOMAINS).some((name) => {
      const usesName = domain.split(/[.-]/).some((word) => word === name || (name.length > 4 && word.startsWith(name)));
      const isOfficial = COMPANY_DOMAINS[name].some((d) => domain === d || domain.endsWith("." + d));
      return usesName && !isOfficial;
    });
  }

  // Step 3: choose the level.
  function chooseLevel(flags, total) {
    if (flags.some((f) => f.score >= 20) || total >= 30) return "high";
    if (total >= 8) return "medium";
    return "low";
  }

  function analyse(message) {
    const parts = splitIntoParts(message);
    const flags = [];

    for (const rule of RULES) {
      const match = parts.find((part) =>
        rule.patterns.some((p) => p.test(part)) && !(rule.unless || []).some((p) => p.test(part)));
      if (match) flags.push(makeFlag(rule, match));
    }

    const emails = findEmailDomains(message);
    const personal = emails.find((e) => PERSONAL_DOMAINS.includes(e.domain));
    if (personal) flags.push(makeFlag(PERSONAL_EMAIL, personal.text));

    const lookalike = [...emails, ...findWebDomains(message)].find((a) => imitatesCompany(a.domain));
    if (lookalike) flags.push(makeFlag(LOOKALIKE, lookalike.text));

    flags.sort((a, b) => b.score - a.score);
    const total = flags.reduce((sum, f) => sum + f.score, 0);
    return { level: chooseLevel(flags, total), total, flags };
  }

  globalThis.JobEngine = { analyse };
})();
