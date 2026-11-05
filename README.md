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

### Publishing changes

Commit and push to `main`; GitHub Pages rebuilds and publishes the site automatically, usually within a
minute or two.

## Brand

The TreasuryPro brand guide, design tokens, website CSS and logo files are in [`brand/`](brand/README.md).

## Links

- TreasuryPro: <https://www.treasury.pro>
- CAPIX Treasury Software: <https://www.capix.net>
