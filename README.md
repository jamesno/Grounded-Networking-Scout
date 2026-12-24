# Grounded Networking Scout

[![License Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-076b57.svg)](LICENSE)

[Open the interactive plan](https://jamesno.github.io/Grounded-Networking-Scout/) · [Compare the generic version](https://jamesno.github.io/Grounded-Networking-Scout/#generic)

What would you ask a business intelligence lead after building a Power BI dashboard for warranty defects?

> I built a Power BI dashboard to show recurring defects and weekly trends. What makes a weekly change worth investigating on the production line?

That question connects an SNHU project with a fictional manufacturer's event description. The plan contains **six conversations across five practice events**. Each recommendation pairs an exact event excerpt with a short piece of work and its source ID.

## Try it

1. Compare **Generic scout** with **My plan**. The generic version picks by date and repeats a hiring question.
2. Read the two quotes on the Riverbend Manufacturing pass. The dashboard is documented. A claim that it reduced defects would need separate evidence.
3. Choose **Practice**, say your opener out loud, then reveal the example.

## How I built it

I adapted the Handshake Networking Scout starter with Codex, JavaScript and Node.js. I chose one résumé bullet or README sentence per evidence record, with a stable ID and a source line. The private project indexed 35 pieces. The coding agent helped match the evidence to events and draft questions. I used deterministic checks for quotations, eligibility, source references and unsupported details.

The starter stress test caught **five of five** planted mistakes on the saved plan, with no flags on the six original picks. An archived fictional event provided a test case for an otherwise plausible match that was closed. This is a result for this dataset, not a general accuracy estimate.

## Run locally

Open index.html in a browser. No API key or package installation is needed. With Node.js 18 or later, run:

```sh
node test.js
```

The public tests validate the exported cards and demonstrate five failure cases against the saved examples. The original source-level checks ran privately. This static site displays their saved results and does not send visitor data to an AI service.

## Scope and privacy

These are fictional listings for practice. The public files contain selected excerpts, job titles and source labels. The full résumé, raw event pages, private review tools and personal contact details stay out of this repository. Source labels refer to private records.

Built by James E. Norwood Jr. for the Handshake Grounded Agents mission. [Coach360 project](https://github.com/jamesno/Coach360-AI-Workplace-Coach)

## License and participation

The [Apache-2.0 license](LICENSE) applies to original software contributions released by the maintainer to the extent the maintainer holds the relevant rights. Third-party materials retain their own terms. See [copyright](COPYRIGHT.md) and [third-party notices](THIRD_PARTY_NOTICES.md).

[Contributing](CONTRIBUTING.md) · [Reporting a security issue](SECURITY.md)
