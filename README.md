# Job Offer Checker

A free, private tool that helps freshers spot warning signs in job messages before they pay money or share documents.

Paste a WhatsApp message, email or job post. The checker shows a risk level, the exact words that raised concern, and how to verify the offer.

## Why it's different

- **Private:** messages are checked in the browser and never uploaded or saved.
- **Explainable:** every warning shows its reason and score. No AI is used at runtime.
- **Careful:** it never calls an offer "safe" or a company a "scam".
- **Governed:** it comes with a risk register, control mapping and incident plan.

## Run it

Download the project and open `index.html`. There is nothing to install.

To run the tests, use Node.js 22 or later:

```
node --test
```

## Governance documents

| Document | What it covers |
|---|---|
| [Risk register](docs/risk-register.csv) | What could go wrong and what is being done |
| [Risk method](docs/RISK_METHOD.md) | How scores and levels work, and their limits |
| [Control mapping](docs/CONTROL_MAPPING.md) | Selected ISO/IEC 27001:2022 controls, data inventory and gaps |
| [Incident response](docs/INCIDENT_RESPONSE.md) | What happens when something goes wrong |
| [Privacy notice](privacy.html) | What happens to users' data |
| [How it works](docs/HOW_IT_WORKS.md) | A plain-language guide to the code |

## Limits

The checker can miss scams and flag genuine offers. Its scores are estimates, it has not been measured on a large set of real messages, and it mainly understands English. Always verify an offer through the company's official website.

If you have lost money to a scam in India, call **1930** or report it at [cybercrime.gov.in](https://cybercrime.gov.in).

Company names are used only to recognise lookalike web addresses. This project is not affiliated with those companies and is not ISO certified.
