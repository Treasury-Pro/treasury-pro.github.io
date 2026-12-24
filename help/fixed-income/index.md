---
title: Fixed interest
description: Bonds, notes and other securities, priced, accrued and revalued.
---

# Fixed interest

Fixed interest contracts are bonds, notes, floating rate notes and other securities you buy or issue. TreasuryPro prices them from yield or price, keeps their rolls (coupon periods), and accrues and revalues them. Market rates for securities are entered on [Fixed Interest Market Rates](../market-data/#market-data-fixed-interest-rates).

## Contracts

### Fixed Interest Contracts {#fixed-income}

Lists your fixed interest contracts (bonds, notes and other securities bought or issued) by status. From here you view, confirm, modify, delete, trade, close and edit the rolls of contracts.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FICONF`, Fixed interest: viewing and confirming contracts  
Tell Me also finds it as: *Fixed Interest Bond Contracts*, *Bonds*
{: .help-meta}

### New Fixed Interest Contract {#fixed-income-new}

Enters a new fixed interest contract: the security, face value, price or yield, dates and rolls.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FITRADER`, Fixed interest: new contracts  
Tell Me also finds it as: *New Bond*
{: .help-meta}

### Debt Net Open Position {#fixed-income-debt-net-position}

Your net debt position by month across fixed interest, swap, FRA and money market contracts.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Debt Net Position*, *Debt Maturity Profile*
{: .help-meta}

### FRN Price Calculator {#fixed-income-frn-price-calculator}

Calculates the price of a floating rate note.

Menu: **Market Data › Market Data Import**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Floating Rate Note Price*, *FRN Calculator*
{: .help-meta}

## Set-up

### Fixed Interest Security Masters {#fixed-income-setup-security-masters}

Maintains the securities you deal in, with their issuer, coupon and maturity.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *Security Masters*, *FI Codes*, *Pricing Codes*
{: .help-meta}

### Fixed Interest Security Types {#fixed-income-setup-security-types}

Maintains the types of fixed interest security.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *FI Security Types*, *Bond Issuers*
{: .help-meta}

### Security Margins {#fixed-income-setup-security-margins}

Maintains the margins applied to each security type.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *Fixed Interest Security Margins*, *Update Security Margins*, *Traded Margins*
{: .help-meta}

### Fixed Interest Transaction Types {#fixed-income-setup-transaction-types}

Maintains the transaction types of fixed interest contract.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *FI Transaction Types*, *Bond Transaction Types*
{: .help-meta}

### Fixed Interest Categories {#fixed-income-setup-categories}

Maintains the categories used to group fixed interest contracts.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *FI Categories*, *Bond Categories*
{: .help-meta}

### Fixed Interest Public Offers {#fixed-income-setup-public-offers}

Maintains public offers of securities, with their spreads.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `FIAdmin`, Fixed interest: the set-up screens  
Tell Me also finds it as: *Public Offers*, *Bond Issues*, *Spreads*
{: .help-meta}

## Reports

### Fixed Interest Position Report {#reports-fixed-income-position}

Your fixed interest position on a date, with floating rate notes priced on their curves.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Position*, *Bond Position*, *Fixed Interest Holdings*
{: .help-meta}

### Fixed Interest Position Report (TIO) {#reports-fixed-income-position-tio}

Your fixed interest position at the contracts' own prices.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Position TIO*, *Position at Cost*
{: .help-meta}

### Fixed Interest Accrued Report {#reports-fixed-income-accrued}

Interest accrued on fixed interest contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Accrued*, *Fixed Interest Accruals*, *Bond Accrued Interest*
{: .help-meta}

### Fixed Interest Revaluation Report {#reports-fixed-income-revaluation}

Revalues fixed interest contracts at market yields.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Revaluation*, *Bond Revaluation*, *Fixed Interest Mark to Market*
{: .help-meta}

### Floating Rate Note Revaluation Report {#reports-fixed-income-frn-position}

Revalues floating rate notes on their curves.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FRN Position*, *FRN Revaluation*
{: .help-meta}

### Fixed Interest Audit Report {#reports-fixed-income-audit-transactions}

The fixed interest audit trail, with roll changes.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Audit*, *Fixed Interest Audit Trail*, *Bond Audit*
{: .help-meta}

### Fixed Interest Sellback Report {#reports-fixed-income-sellback}

Fixed interest contracts sold in a period.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Sellbacks*, *Sold Bonds*
{: .help-meta}

### Fixed Interest Maturity Report {#reports-fixed-income-maturity}

The rolls running on a date, with their interest and the current portion.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Maturity*, *Roll Period Accrual*, *Current Portion*
{: .help-meta}

### Debt Net Open Position Report {#reports-fixed-income-debt-net-position}

Your net debt position for the twelve months to a date.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Debt Net Position Report*, *Debt Position by Month*
{: .help-meta}

### FI End of Month Accrual (Auto Reversing) {#reports-fixed-income-end-of-month-accrual}

Interest accrued at month end, reversing on the first day of the next month.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *End of Month Accrual*, *FI Accrual*
{: .help-meta}

### FI End of Month Accrual (Last Day) {#reports-fixed-income-end-of-month-accrual-last-day}

Interest accrued at month end, counting the last day of the month.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *End of Month Accrual 2F*, *Non-Auto Reversing*
{: .help-meta}

### FI End of Month Accrual (First Day) {#reports-fixed-income-end-of-month-accrual-first-day}

Interest accrued at month end, counting from the first day of the month.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *End of Month Accrual Japan*, *Non-Auto Reversing*
{: .help-meta}

### Fixed Interest Fee Accrual Report {#reports-fixed-income-fee-accrual}

Fees accrued on the running roll of each contract.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FI Fee Accrual*, *End of Month Fee Accrual*
{: .help-meta}
