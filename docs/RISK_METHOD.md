# Risk method

The project scores two different things with the same formula: **score = likelihood × impact**, each from 1 to 5.

| | Warning signs in the app | Risks in the register |
|---|---|---|
| Question | Is this message risky for the user? | What could go wrong with this project? |
| Likelihood | How strongly the sign suggests a scam | How likely the event is |
| Impact | How badly the user could be hurt | How badly users, companies or the project could be hurt |

## Levels in the app

| Level | Condition |
|---|---|
| High | Any one sign scores 20 or more, or the total is 30 or more |
| Medium | The total is 8 or more |
| Low | Anything less. This never means "safe" |

One serious sign, such as an OTP request, is enough for High. Several smaller signs can also add up to High.

## Limits

- The scores are reasoned estimates, not measured statistics.
- The checker mainly understands English, with a few Hinglish patterns.
- It cannot read screenshots or confirm that a company or website is real.
- Official government exams can charge an application fee, which the checker may flag.

## Changing a score or rule

1. Write down the reason.
2. Add a test message that shows the problem.
3. Change the rule and run `node --test`.
4. Update the risk register if a project risk has changed.
