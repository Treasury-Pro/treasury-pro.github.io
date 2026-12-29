# treasury-pro.github.io

Source for the **TreasuryPro** SaaS marketing website, published with GitHub Pages at
**[treasury.pro](https://www.treasury.pro)**.

## About TreasuryPro

TreasuryPro is the web-based, Software-as-a-Service (SaaS) edition of CAPIX Treasury Software.

[CAPIX](https://www.capix.net) is a well-established vendor of treasury management software. Its existing
product is a Windows desktop application built on Microsoft Access, backed by a Microsoft SQL Server
database. That application is being used as the basis for TreasuryPro, a new web application that will
be delivered to customers as a hosted SaaS offering — giving organisations access to CAPIX treasury
functionality through a browser, without installing or maintaining desktop software or database servers.

| | Existing CAPIX application | TreasuryPro |
|---|---|---|
| Platform | Windows desktop | Web browser |
| Front end | Microsoft Access | Web application |
| Database | Microsoft SQL Server | Hosted by the SaaS platform |
| Delivery | Installed on-premises | Software-as-a-Service |

## This repository

This repository contains the public website for TreasuryPro only — it does not contain the TreasuryPro
application itself. The site is served by [GitHub Pages](https://pages.github.com/) from the `main` branch.

### Custom domain

The site is served on the custom domain `www.treasury.pro`, configured by the [`CNAME`](CNAME) file in
the repository root. Do not delete or rename this file, or GitHub Pages will stop serving the custom domain.

DNS for `treasury.pro` must point at GitHub Pages:

- `www` — a `CNAME` record to `treasury-pro.github.io`
- apex (`treasury.pro`) — `A`/`AAAA` records to the GitHub Pages IP addresses, so it redirects to `www`

See GitHub's guide to [managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

### FAQ

The FAQ at [`/faq/`](faq/index.html) shows the questions and answers in [`_data/faq.yml`](_data/faq.yml), and gives
search engines the same answers as FAQPage structured data. Edit the YAML to add or change a question; keep each answer
true to the home page or the help topic it links. `/FAQ` ([`FAQ.html`](FAQ.html)) redirects to `/faq/`.

### Sign-up

The sign-up page at [`/signup/`](signup/index.html) asks for a demonstration or a new subscription: the organisation
(the new TreasuryPro client), the contact person and the people who will use TreasuryPro. GitHub Pages cannot store a
form, so [`assets/signup.js`](assets/signup.js) posts it to TreasuryPro, `POST https://app.treasury.pro/api/signup`.
The app keeps the request, emails the contact person a confirmation with a reference, and opens a conversation for the
CAPIX team in Chatwoot; CAPIX then sets the organisation and its users up. The app only accepts it from
`https://www.treasury.pro` (its `SignUp:AllowedOrigins`), a few times per address, and with a
Turnstile token for the action `signup` (the widget and its public site key are in `assets/signup.js`; the app holds
the secret key). The app's side is documented in its
repository's `docs/signup.md`.

### Support chat

Every page (`index.html`, `404.html` and `_layouts/help.html`) loads [`assets/chat.js`](assets/chat.js), the Chatwoot
website widget from `https://support.treasury.pro`. It uses the same TreasuryPro website inbox as app.treasury.pro, so
`www.treasury.pro` must be listed in that inbox's website domains in Chatwoot. Visitors here are anonymous; each
conversation's contact carries the custom attribute `site` (`www.treasury.pro`) to tell it apart from the app's.

### Publishing changes

Commit and push to `main`; GitHub Pages rebuilds and publishes the site automatically, usually within a
minute or two.

### Building the site locally

The [`Gemfile`](Gemfile) pins the same Jekyll, plugins and Liquid as GitHub Pages. With Ruby 3.3 and its DevKit
installed (on Windows: `winget install RubyInstallerTeam.RubyWithDevKit.3.3`):

```sh
bundle install
bundle exec jekyll serve   # http://localhost:4000, rebuilt on every change
```

The output goes to `_site/`, which is not committed.

## Help

The TreasuryPro online help is in [`help/`](help/), written in Markdown and published at
<https://www.treasury.pro/help/>. GitHub Pages renders it with Jekyll ([`_config.yml`](_config.yml)) in the layout
[`_layouts/help.html`](_layouts/help.html), styled by [`assets/help.css`](assets/help.css). The marketing pages have no
front matter, so Jekyll publishes them unchanged.

- **One topic per business area:** `help/<area>/index.md`, plus the general topics in `help/getting-started/`. The
  side menu lists them in [`_data/help.yml`](_data/help.yml); add a new topic there.
- **TreasuryPro links to each page's heading.** Its **?** button opens `help/<area>/#<id>`. The area is the first
  segment of the page's address (the second for `reports/...`), and the id is the address with every run of characters
  other than letters and digits made one hyphen. So the page `/deposits/rates` opens `help/deposits/#deposits-rates`,
  and its heading is written `### Deposit Rates {#deposits-rates}`. Keep those ids when you edit a heading.
- **Checking it:** in the TreasuryPro repository, the test `HelpTopicsTests.The_online_help_has_a_heading_for_every_menu_page`
  reads this folder (a clone beside that repository, or the folder in `CAPIX_HELP_REPO`) and lists every page that has
  no heading here.
- **Writing:** follow the voice in the [brand guide](brand/README.md): Australian English and sentence case for
  headings, with the app's own Title Case names for pages, fields and buttons, in bold. Under each page's description,
  the lines marked `{: .help-meta}` give its menu, permission and the other names Tell Me finds it by.
- **Search** (`assets/help.js`) reads the pages listed in `help/pages.json` in the browser and splits them at their
  headings, so there is no search index to maintain.

## Brand

The TreasuryPro brand guide, design tokens, website CSS and logo files are in [`brand/`](brand/README.md).

## Links

- TreasuryPro: <https://www.treasury.pro>
- CAPIX Treasury Software: <https://www.capix.net>
