---
title: Futures
description: Futures contracts, clients, netting, margins and brokerage.
---

# Futures

The Futures module records futures contracts for you or for your clients, nets bought and sold contracts, calculates margins, and prints client confirmations and statements. Futures prices are entered on the [Market data](../market-data/) pages.

## Contracts

### Futures Contracts {#futures}

Lists your futures contracts by status, revalued at the latest prices. From here you view, modify, delete, close and margin contracts.

Menu: **Contracts › Futures**  
Permission: `FTView`, Futures: viewing contracts  
Tell Me also finds it as: *Futures Contracts*, *Open Contracts*, *Settlements*
{: .help-meta}

### New Futures Contract {#futures-new}

Enters a new futures contract.

Menu: **Contracts › Futures**  
Permission: `FTTrader`, Futures: entering contracts  
Tell Me also finds it as: *Futures Contract Entry*, *New FT Contract*
{: .help-meta}

### Futures Batch Input {#futures-confirmations}

Batch input: enters and confirms many futures contracts at once.

Menu: **Contracts › Futures**  
Permission: `FTTrader`, Futures: entering contracts  
Tell Me also finds it as: *Batch Input*, *Allocation and Confirmation*, *Confirm Futures Contracts*
{: .help-meta}

### Futures Contract Netting {#futures-netting}

Nets bought and sold futures against each other, first in first out or by your own allocation, and prints the result.

Menu: **Contracts › Futures**  
Permission: `FTClose`, Futures: closing contracts  
Tell Me also finds it as: *Perform Futures Netting*, *FIFO*, *Specific Allocation*
{: .help-meta}

### Futures Margin Processing {#futures-margins}

Calculates margins on open futures and prints the calculation.

Menu: **Contracts › Futures**  
Permission: `FTMargin`, Futures: margins  
Tell Me also finds it as: *Futures Margin Calc*, *Margin Calls*, *Margin Variation*
{: .help-meta}

### Margin Call Movement {#futures-margin-call-movement}

Shows margin call movements and prints margin call notices.

Menu: **Contracts › Futures**  
Permission: `FTView`, Futures: viewing contracts  
Tell Me also finds it as: *Margin Calls Movement*, *Futures Margin Call Movement*
{: .help-meta}

## Clients

### Futures Clients {#futures-clients}

Maintains futures clients and their accounts.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Manage Futures Client*, *Client Account*
{: .help-meta}

### Client Daily Confirmations {#futures-client-confirmations}

Prints each client's daily confirmations.

Menu: **Contracts › Futures**  
Permission: `FTView`, Futures: viewing contracts  
Tell Me also finds it as: *Client Confirmation*, *Client Daily Confirmations (print)*, *Client Daily Confirmations (preview)*
{: .help-meta}

### Client Monthly Statements {#futures-client-statements}

Prints each client's monthly statement.

Menu: **Contracts › Futures**  
Permission: `FTView`, Futures: viewing contracts  
Tell Me also finds it as: *Client Statements*, *Client Monthly Statements (print)*, *Client Monthly Statements (preview)*
{: .help-meta}

### SFE Reportable Positions Export {#futures-sfe-export}

Creates the file of reportable positions for the Sydney Futures Exchange.

Menu: **Contracts › Futures**  
Permission: `FTTrader`, Futures: entering contracts  
Tell Me also finds it as: *SFE Reportable Positions*, *Sydney Futures Exchange*, *PBA*
{: .help-meta}

## Set-up

### Futures Groups {#futures-setup-groups}

Maintains groups of futures.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Futures Group*, *Pricing Method*
{: .help-meta}

### Futures Items {#futures-setup-items}

Maintains the futures you trade, with their contract details and how maturity dates are worked out.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Futures Item*, *Maturity Dates*, *Exchange Code*
{: .help-meta}

### Maturity Dates {#futures-setup-maturity-dates}

Shows each future's maturity dates and creates their item codes.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Futures Maturity Dates*, *Item Codes*
{: .help-meta}

### Client Brokerage Rates {#futures-setup-brokerage}

Maintains the brokerage rates charged to each client.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Futures Brokerage*, *Brokerage Share*
{: .help-meta}

### Futures Limit Periods {#futures-setup-limit-periods}

Maintains the periods futures limits are measured over.

Menu: **Contracts › Futures**  
Permission: `FTADM`, Futures: the set-up screens  
Tell Me also finds it as: *Limit Periods*, *Up to Years*, *Percentage*
{: .help-meta}

## Reports

### Futures Open Contracts {#reports-futures-open-contracts}

Open futures contracts at current prices.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Open Contracts*, *Futures Open Position*, *Futures Unrealised P/L*
{: .help-meta}

### Futures Open Contracts - Original Prices {#reports-futures-open-contracts-original-price}

Open futures contracts at their original prices.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Open Original Price*, *Futures Traded Prices*
{: .help-meta}

### Futures Revaluations {#reports-futures-revaluations}

Revalues futures contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Revaluations*, *Futures Revals*, *Futures Mark to Market*
{: .help-meta}

### Futures Reval Summary {#reports-futures-revaluation-summary}

A summary of the futures revaluation.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Revaluation Summary*, *Futures Reval Totals*
{: .help-meta}

### Futures Revalue Contract {#reports-futures-revalue-contracts}

Revalues the contracts you choose.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Revalue Contract*, *Futures Contract Revaluation*
{: .help-meta}

### Futures Trade History Report {#reports-futures-trade-history}

The history of futures trades.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Trade History*, *Futures Trades by Institution*
{: .help-meta}

### Futures Audit Report {#reports-futures-audit}

The futures audit trail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Audit*, *Futures Audit Trail*
{: .help-meta}

### Futures Client List {#reports-futures-client-list}

Lists futures clients.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Clients*, *Futures Client Contacts*
{: .help-meta}

### Futures Broker Client List {#reports-futures-broker-client-list}

Lists futures clients by broker.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Broker Clients*, *Futures Dealer Clients*
{: .help-meta}

### Futures Client Financial Position Summary {#reports-futures-client-financial-summary}

A summary of each client's financial position.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Client Financial Summary*, *Futures Client Cash and Margin*
{: .help-meta}

### Futures Broker Commission {#reports-futures-broker-commission}

Commission earned by each broker, in detail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Broker Commission*, *Futures Dealer Brokerage*
{: .help-meta}

### Futures Broker Commission Summary {#reports-futures-broker-commission-summary}

A summary of commission by broker.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Broker Commission Summary*, *Futures Dealer Brokerage Totals*
{: .help-meta}

### Futures Commission Summary {#reports-futures-commission-summary}

A summary of commission.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FT Commission Summary*, *Futures Fees and Commission*
{: .help-meta}
