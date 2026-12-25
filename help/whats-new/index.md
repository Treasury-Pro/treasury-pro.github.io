---
title: What's new
description: Recent changes to TreasuryPro, newest first.
---

# What's new

Recent changes to TreasuryPro, newest first. Your organisation decides when its TreasuryPro is updated, so a change listed here may reach you a little later.

## 24 December 2026

### Sign in with your email address or network account

If you sign in with a TreasuryPro password, you now enter your **email address** (or your Windows network account, such as CORP\jsmith) on the **Sign In** page, instead of a separate sign-in name. Your password is unchanged. See [Signing in](../getting-started/signing-in/).

Administrators: a user needs an email address or a network account on the **Users** page before they can be given a password. **TreasuryPro Password** now shows what the user signs in with.

### Locked out after ten wrong passwords

After ten wrong passwords in a row, TreasuryPro makes the user inactive and shows: *You have been locked out of TreasuryPro for security reasons. Please contact your administrator.* The number can be changed under **Maximum Password Failures** in [Security Settings](../admin/#admin-security-settings). The lock no longer wears off after 15 minutes.

Administrators let the user back in on the **Users** page: tick **Active** and select **Save**. That also resets the count of wrong passwords. You cannot make yourself inactive. See [Users](../admin/#admin-users).

### Users' email addresses

The **Users** page has an **Email** column. TreasuryPro checks each address as you type it, and **Save** stays unavailable until the address is valid. Users who sign in with a TreasuryPro password must each have their own address; other users may share one, such as a team mailbox.

### TreasuryPro sends email

TreasuryPro can now send email, from **TreasuryPro &lt;DoNotReply@treasury.pro&gt;**. The new [Email](../admin/#admin-email) page (from **System Options**) shows whether email is set up, and sends a test message so you can check that it arrives.

## 23 December 2026

### Help for the page you are on

The **?** in the top bar opens this help at the topic for the page you are on, in a new tab. Every page has a topic, with the names it had in the CAPIX desktop application.

### Deposits reports

The Report Manager's Deposits group now has the [transaction list, position report, audit list, accrued interest report, maturity by month and withheld tax report](../deposits/#reports-deposits-transaction-list).

### Deposit payments and statements

- [Deposit Payments](../deposits/#deposits-payments): pay interest by cheque or direct entry, preview the payment lists, print the cheques and save the direct entry file, with each account's payment set-up.
- A deposit contract's **Statement** and **Confirmation**, including the statement of a closed contract.
- [Deposits Inquiry](../deposits/#deposits-inquiry), and [Tax Office Reporting Setup](../deposits/#deposits-setup-tax-office-reporting).

## 22 December 2026

### Deposits

The [Deposits](../deposits/) area: deposit contracts (new, view, modify, and release to another rates group), investment accounts and investors, investor types, addresses and settlement accounts, deposit rates, and the transaction types, rate ranges and rate groups behind them.

### Equities

[Equities](../equities/) is complete: rights and options contracts with their confirmation, and the equities transaction and audit reports.

## 21 December 2026

### Equities contracts and set-up

Equity contracts (new, view, confirm, modify, close and delete) with their confirmation, average price and diary notes; equities rates and their import; and the set-up: securities, security types, transaction types, companies, the industry classification, asset classes, indices and asset allocation.

### Clearer messages when something goes wrong

When TreasuryPro's database needs an update, or cannot be reached, every page says so plainly. An unexpected error shows a reference number and whom to contact, instead of technical detail. See [Troubleshooting](../getting-started/troubleshooting/).

## 20 December 2026

- [Futures](../futures/) is complete: contracts, batch input and confirmation, netting, margins and margin calls, clients and brokerage, futures rates and their import, the SFE reportable positions export, client confirmations and statements, and the futures reports.
- [Risk management](../risk/): hedge relationships (cash flow and fair value), hedge types, risk targets, documentation topics and answers.
- **Treasury Navigator** (Enquiries): every module's unconfirmed and unsettled contracts in one place, each linked to its confirm or settle page.
- **User Permissions** (Admin › Users): set each user's access to each section.
- [Amortisation](../amortisation/) and [Interest rate options](../iro/) are complete, with their reports.
