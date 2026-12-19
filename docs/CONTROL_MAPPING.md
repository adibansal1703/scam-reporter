# Control mapping: ISO/IEC 27001:2022 Annex A

A self-assessment for learning. The project is **not certified or audited**, and this covers selected controls only.

| Control | What the project does | Status |
|---|---|---|
| 5.9 Inventory of information and other associated assets | Data inventory below | In place |
| 5.15 Access control | One GitHub account controls changes | Partial: confirm two-factor authentication |
| 5.23 Information security for use of cloud services | GitHub is the only planned provider, and the privacy notice names it | Partial: no formal provider review |
| 5.24 Incident management planning and preparation | [Incident response plan](INCIDENT_RESPONSE.md) | Partial: not rehearsed |
| 5.34 Privacy and protection of PII | Messages stay in the browser; privacy notice provided | In place; no legal review |
| 8.26 Application security requirements | Content security policy; pasted text is never run as code | In place |
| 8.28 Secure coding | No third-party code; input length is limited | In place |
| 8.29 Security testing in development and acceptance | Automated rule and long-input tests | Partial: no independent security test |
| 8.32 Change management | Git history; tests run on each push | Partial: no second reviewer |

## Data inventory

| Data | Where it goes | Kept for |
|---|---|---|
| Pasted message | User's browser memory only | Until cleared or the page is closed |
| Wrong-result report | Public GitHub issue | Until deleted |
| Visitor technical data, such as IP address | GitHub, as host | Set by GitHub |

India's DPDP Act informed the choice to collect as little as possible. No legal compliance assessment has been done.
