# How it works: the owner's guide

Read this with the code open. By the end you should be able to explain the project without notes.

## The idea in one line

Message pasted → rules look for warning signs → scores are added → result and reasons are shown.

## The files

| File | Job | Think of it as |
|---|---|---|
| `index.html` | Text box, buttons and headings | The building |
| `styles.css` | Colours, spacing, dark mode | The paint |
| `rules.js` | What counts as a warning sign | The checklist |
| `engine.js` | Applies the checklist and scores it | The inspector |
| `app.js` | Connects the page to the engine | The receptionist |
| `privacy.html` | What happens to people's data | The notice on the wall |
| `tests/engine.test.js` | Example messages with expected results | The exam |
| `.github/` | Report form, and automatic tests on GitHub | The office routine |

Rules and engine are separate so you can change what counts as suspicious without touching the scoring.

## Follow one message

Take *"We never charge candidates. Please transfer Rs 1,200 for your gate pass."*

1. Clicking **Check message** runs `showResult()` in `app.js`.
2. That calls `analyse()` in `engine.js`.
3. `splitIntoParts()` cuts the message into two sentences.
4. Each rule looks at each part. The first sentence is a denial. The second matches the `fee` rule.
5. `makeFlag()` calculates 5 × 5 = 25.
6. `chooseLevel()` sees a score of 20 or more and returns `high`.
7. `app.js` shows the level, the reason and the exact words.

Splitting matters: otherwise the scammer's "we never charge" would cancel their own fee request.

## Read one rule

```js
{
  id: "chat", likelihood: 2, impact: 2,
  title: "Moves the process to WhatsApp or Telegram",
  why: "Some genuine recruiters use chat...",
  patterns: [/\b(?:whatsapp|telegram)\b/i],
}
```

The pattern is a **regular expression** (regex), a way to describe text to search for:

| Piece | Meaning |
|---|---|
| `/ ... /` | Start and end of the pattern |
| `\b` | Edge of a word |
| `(?:whatsapp\|telegram)` | Either word |
| `i` | Ignore capital letters |

Some rules also have `unless`. If an `unless` pattern matches the same part, the sign is cancelled. That is how "we never charge a fee" avoids a false alarm.

## How fake web addresses are spotted

`imitatesCompany()` asks two questions: does the address use a known company name, and is it missing from our list for that company? `careers.tcs.com` is fine because it ends in `.tcs.com`. `tcs-careers.in` is flagged.

## How the risk register is built

Open `risk-register.csv`. Each row is one thing that could go wrong **with this project**.

| Column | Question it answers |
|---|---|
| Risk | Because of what, what may happen, and who is hurt? |
| Likelihood, Impact, Score | How likely, how bad, and the two multiplied |
| Treatment | What are we doing about it? |
| Treatment status | Is it actually done? |
| Residual risk | What is left after treatment? |
| Owner, Review date | Who is responsible, and when do we look again? |

Scores show the risk before treatment. When something happens, such as a wrong result being reported, update the row and commit the change. Git then keeps a dated history.

## Words to know

- **False positive:** a genuine job is flagged.
- **False negative:** a scam is missed.
- **Control:** something that reduces a risk, such as not storing messages.
- **Residual risk:** what remains after controls.
- **Data minimisation:** collecting only what you need. Here, nothing you paste is collected.
- **Content security policy (CSP):** a line near the top of `index.html` telling the browser what the page may load. Ours blocks background network requests.
- **Commit:** a saved version in Git, with a message explaining the change.

## Questions an interviewer may ask

**Why not use AI?** Rules are free, private and explainable: every result shows its reason. The trade-off is that they miss wording we have not covered.

**How did you choose the scores?** They are reasoned estimates of how strongly a sign suggests a scam and how much harm it could cause. They should be adjusted using real messages.

**How accurate is it?** Say only what you have measured. The automated tests are messages written for the project, so passing them does not prove real-world accuracy.

**Why never say "safe"?** A missed scam could cost someone money. See risk R1.

**Is it ISO 27001 compliant?** No. Selected controls are mapped, with gaps listed.

**Did you use AI to build it?** Answer honestly, then explain the decisions and what you changed yourself.

## Practise

1. Add a test for a real scam message, with personal details removed. If it fails, improve a rule.
2. Challenge one likelihood score and write down your reason.
3. Add a risk of your own to the register.
