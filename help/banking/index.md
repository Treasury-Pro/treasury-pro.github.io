---
title: Banking and cash book
description: Bank accounts, the cash book, reconciliations, interest and cash projections.
---

# Banking and cash book

The cash book records the money moving through your bank accounts: deposits, withdrawals and transfers you enter, and the settlements of contracts in the other modules. From it you reconcile accounts with the bank, calculate interest, and project balances forward.

## Cash book

### Cash Book {#banking-cashbook}

The cash book: every deposit, withdrawal and transfer in your bank accounts, with filters by account, date and status. Change, delete or cancel entries from here, with each change recorded in the audit trail.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book
{: .help-meta}

### Account Balances {#banking-cashbook-view-balances}

The cash book's account balances: the balance of each bank account, by date.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book
{: .help-meta}

### Cashbook Projection {#banking-cashbook-view-projection}

The cash book's projection: expected balances of each account over the coming days, from entered and scheduled cash flows.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book  
Tell Me also finds it as: *Cash Flow Forecast*
{: .help-meta}

### Cash Book Entry {#banking-cashbook-entry}

Enters a deposit, withdrawal, transfer between accounts, change to an earlier entry, or cancelled cheque. Saving needs write access to cash book reports as well.

Menu: **Banking › Cash Book**  
Permission: depends on what you do on the page
{: .help-meta}

### Statement {#banking-cashbook-statement}

Prints a bank statement for an account over a period, from the cash book.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book  
Tell Me also finds it as: *Client Account Statement*, *Bank Statement*
{: .help-meta}

### Cash Book Schedules {#banking-cashbook-schedules}

Maintains scheduled cash flows: regular payments and receipts that repeat on a schedule, and the entries they create.

Menu: **Banking › Cash Book**  
Permission: `CBEntry`, Banking: enter deposits, withdrawals and transfers
{: .help-meta}

### Bank Reconciliation {#banking-cashbook-reconciliation}

Reconciles a bank account: tick off cash book entries against the bank statement and see the difference. You can print the reconciliation.

Menu: **Banking › Electronic Banking**  
Permission: `CBREC`, Banking: bank reconciliation  
Tell Me also finds it as: *Account Reconciliations*
{: .help-meta}

### Interest Calculations {#banking-cashbook-interest}

Calculates interest on bank account balances for a period, for many accounts at once, and posts it to the cash book.

Menu: **Banking › Electronic Banking**  
Permission: `CB`, Banking: the cash book  
Tell Me also finds it as: *Account Interest Calculations*
{: .help-meta}

## Set-up

### Bank Accounts {#banking-setup-accounts}

Maintains your bank accounts: bank, currency, unit, interest and overdraft details, and the account's settings in the cash book.

Menu: **Admin › Banking**  
Permission: `BSBanking`, Base system: banking set-up
{: .help-meta}

### Account Groups {#banking-setup-account-groups}

Maintains groups of bank accounts, for reporting and projections.

Menu: **Admin › Banking**  
Permission: `BSBanking`, Base system: banking set-up
{: .help-meta}

### Fee Types {#banking-setup-fee-types}

Maintains the types of bank fee.

Menu: **Admin › Banking**  
Permission: `BSBanking`, Base system: banking set-up
{: .help-meta}

### Tax Types {#banking-setup-tax-types}

Maintains the types of tax applied to bank transactions.

Menu: **Admin › Banking**  
Permission: `ADMIN`, Base system: administration
{: .help-meta}

### Cash Book Entry Types {#banking-setup-entry-types}

Maintains the types of cash book entry, and how each one behaves.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book
{: .help-meta}

### Settlement Types {#banking-setup-settlement-types}

Maintains the ways contracts are settled, such as direct credit or cheque.

Menu: **Banking › Cash Book**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Schedule Types {#banking-setup-schedule-types}

Maintains the types of scheduled cash flow.

Menu: **Banking › Cash Book**  
Permission: `CBEntry`, Banking: enter deposits, withdrawals and transfers
{: .help-meta}

### Overdraft Rate Types {#banking-setup-overdraft-rate-types}

Maintains the types of overdraft and credit interest rate.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book  
Tell Me also finds it as: *OD Rate Types*
{: .help-meta}

### Overdraft Rates {#banking-setup-overdraft-rates}

Maintains the interest rates for each overdraft rate type, by date.

Menu: **Banking › Cash Book**  
Permission: `CB`, Banking: the cash book  
Tell Me also finds it as: *OD Rates*
{: .help-meta}

### Banking Interface Configuration {#banking-setup-interfaces}

Configures the interfaces with your banks, used to exchange files.

Menu: **Banking › Electronic Banking**  
Permission: `ADMIN`, Base system: administration
{: .help-meta}

## Reports

### Cashbook Transaction List {#reports-banking-transaction-list}

Lists cash book entries for the accounts and period you choose.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Account Transaction Report*, *Cash Book Transactions*, *Bank Account Transactions*
{: .help-meta}

### Cashbook Transaction List with Normal and Equivalent Currencies {#reports-banking-transaction-list-all}

Lists cash book entries with their amounts in both the account's currency and an equivalent currency.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Foreign Currency Transactions*, *Account Currency Transactions*
{: .help-meta}

### Cashbook Client Bank Statement {#reports-banking-statement}

A client bank statement for an account and period.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Bank Statement*, *Client Bank Statement*, *Account Statement*
{: .help-meta}

### Cashbook Segmented Client Bank Statement {#reports-banking-segmented-statement}

A client bank statement split into segments, for accounts kept on behalf of several clients.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Segmented Statement*, *Account Bank Statement*
{: .help-meta}

### Exposure Analysis Report {#reports-banking-exposure-analysis}

Analyses exposure strategies on your yield curves, for hedge effectiveness.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cash Flow Hedge*, *Hedge Effectiveness*
{: .help-meta}

### Dealer Cashbook Position Report {#reports-banking-position}

Each bank account's cash position on a date, as a dealer sees it.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cash Position*, *Bank Position*
{: .help-meta}

### Cashbook OD Calculation Report {#reports-banking-od-calculation}

Shows how overdraft and credit interest was calculated for each account, day by day.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Overdraft Interest*, *Interest Calculations Report*
{: .help-meta}

### Cashbook FID Calculation Report {#reports-banking-fid-calculation}

Calculates financial institutions duty on deposits for a period.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FID*, *Financial Institutions Duty*
{: .help-meta}

### Cashflow Projections Report {#reports-banking-cashflow-projection}

Projects cash flows from the cash book and money market contracts, with facility limits.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cash Flow Projection*
{: .help-meta}

### Cashbook Projections Report {#reports-banking-projection}

Projects each account's balance over a period from the cash book.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cash Projection*
{: .help-meta}

### Cashbook Projections (1 Month) Report {#reports-banking-month-forecast}

A one-month cash forecast for each account, day by day.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Monthly Cash Forecast*, *Cash Forecast*
{: .help-meta}

### Cashbook Audit Report {#reports-banking-audit}

Lists the changes made to cash book entries, with who made them and when.

Menu: **Banking › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cash Book Audit Trail*, *Cash Book Changes*
{: .help-meta}
