---
title: Interest rate swaps
description: Interest rate and cross currency swaps, rate resets and revaluation.
---

# Interest rate swaps

An interest rate swap exchanges interest payments on a notional amount, such as fixed for floating. TreasuryPro records each swap's legs and roll schedule, resets floating rates, and revalues swaps from yield curves.

## Contracts

### Interest Rate Swap Contracts {#swaps}

Lists your interest rate swap contracts by status, with each one's next maturity. From here you view, confirm, modify, delete, reset rates on and close swaps.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPCONF`, Interest rate swaps: viewing and confirming contracts  
Tell Me also finds it as: *Swap Contracts*, *IRS*
{: .help-meta}

### New Interest Rate Swap {#swaps-new}

Enters a new interest rate swap: the counterparty, the pay and receive legs, rates, dates and roll schedule.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPADD`, Interest rate swaps: new contracts  
Tell Me also finds it as: *Interest Rate Swap Entry*, *New Swap*
{: .help-meta}

### Floating Rate Reset {#swaps-rate-reset}

Resets the floating rate on many swaps at once.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPUPDATE`, Interest rate swaps: changing contracts, and the global floating rate reset  
Tell Me also finds it as: *Global Swaps Rate Reset*, *BBSW*
{: .help-meta}

## Set-up

### Swap Transaction Types {#swaps-setup-transaction-types}

Maintains the transaction types of interest rate swap.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPDESCRIPTION`, Interest rate swaps: the transaction types  
Tell Me also finds it as: *Interest Rate Swap Transaction Types*
{: .help-meta}

### Swap Rate Reset Types {#swaps-setup-rate-reset-types}

Maintains the types of floating rate reset.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPDESCRIPTION`, Interest rate swaps: the transaction types
{: .help-meta}

### Swap Limit Periods {#swaps-setup-limit-periods}

Maintains the periods swap limits are measured over.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPDESCRIPTION`, Interest rate swaps: the transaction types
{: .help-meta}

### Swap Revaluation Methods {#swaps-setup-revaluation-methods}

Maintains the methods used to revalue swaps.

Menu: **Contracts › Long Term Debt/Investments**  
Permission: `SWAPDESCRIPTION`, Interest rate swaps: the transaction types
{: .help-meta}

## Reports

### Interest Rate Swap Transaction Report {#reports-swaps-transactions}

Lists interest rate swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Transaction List*, *Swap Weighted Average Rate*, *Notional Amount*
{: .help-meta}

### Interest Rate Swap Register {#reports-swaps-register}

The register of interest rate swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Register*, *Swap Next Maturity*, *Net Interest*
{: .help-meta}

### Interest Rate Swap Accrual Report {#reports-swaps-accrual}

Interest accrued on swaps at a date.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Accrual*, *Accrued In Period*, *Swap Accrued Interest*
{: .help-meta}

### Interest Rate Swap Summary Accrual Report {#reports-swaps-accrual-summary}

A summary of interest accrued on swaps, including forward start swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Summary Accrual*, *Swap Accrued Interest*, *Forward Start Swaps*
{: .help-meta}

### Interest Rate Swap Audit Trail Report {#reports-swaps-audit-trail}

The swap audit trail: every change to contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Audit Trail*, *Swap Audit Trial*, *Realised P/L*
{: .help-meta}

### Interest Rate Swap Audit Movements Report {#reports-swaps-movements}

Movements in swaps over a period, from the audit trail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Movements*, *Swap Audit Movements*, *Fixed Pay/Rec*
{: .help-meta}

### Interest Rate Swap Revaluation Report {#reports-swaps-revaluation-report}

Revalues swaps on a date from the yield curves.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Revaluation*, *Swap PV*, *Swap Discount Factors*
{: .help-meta}

### Interest Rate Swap Position Report {#reports-swaps-position}

The position of interest rate swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *IRS Position*, *Normal Swap Position*, *Net Accrued Interest*
{: .help-meta}

### Interest Rate Cross Currency Swaps Position Report {#reports-swaps-cross-currency-position}

The position of cross currency swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cross Currency Swap Position*, *Swap Position*, *Swap Market Value*
{: .help-meta}

### Interest Rate Swap Risk Valuation Report {#reports-swaps-risk-valuation}

Revalues swaps at shifted rates, to show how their value changes as rates move.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Risk Valuation*, *Swap Rate Sensitivity*, *Swap NPV Steps*
{: .help-meta}

### Interest Rate Swap Risk Valuation Date Report {#reports-swaps-risk-valuation-date}

The risk valuation on a date you choose.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Risk Valuation Date*, *Swap Value by Date*, *Swap NPV Dates*
{: .help-meta}

### Interest Rate Swap Average Rates {#reports-swaps-average-rates}

The average hedge rates of your swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Average Hedging Rates*, *Average Hedge Rate*, *Swap Average Rate*
{: .help-meta}

### Interest Rate Swap Weighted Average Swap Rate {#reports-swaps-weighted-average-rate}

The weighted average fixed rate of your swaps.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Weighted Average Rate*, *Fixed Paying Notional Balance*, *Swap Rate by Period*
{: .help-meta}

### Interest Rate Swap Roll Schedule {#reports-swaps-roll-schedule}

The roll schedule of swaps: each period's dates, rates and interest.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Swap Roll Schedule*, *Swap Schedule*, *Swap Rolls*
{: .help-meta}

### Interest Rate Fixed Amount Graph {#reports-swaps-fixed-amount-graph}

A chart of fixed amounts across your interest rate contracts over time.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Fixed Amount Graph*, *Swaps and Options Chart*, *Average Fixed Rate*
{: .help-meta}
