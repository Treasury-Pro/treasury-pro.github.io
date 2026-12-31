---
title: Foreign exchange
description: FX contracts, internal contracts and FX options, with rates, revaluation and exposure reports.
---

# Foreign exchange

Foreign exchange covers three kinds of contract:

- **FX contracts:** forward and spot deals with banks and other external counterparties.
- **FX internal contracts:** deals between the treasury and your own units, which pass on cover for their exposures.
- **FX options:** the right to exchange currencies at an agreed rate, valued with the Black-Scholes model.

FX spot rates and forward points are entered on **FX Rates**.

## FX contracts

### FX Contracts {#fx-deals}

Lists your FX contracts (forward exchange and spot deals with external counterparties) by status: unconfirmed, open, closed and more. From here you view, confirm, modify, delete, settle, close and roll contracts.

**Revalue**, beside an open contract, values it at a date you choose: the current spot rate, the spot rate adjusted by the forward points to its value date, and the gain or loss against the contract's own rate.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Foreign Exchange External Contracts*, *FX Deals*
{: .help-meta}

### New FX Contract {#fx-deals-new}

Enters a new FX contract: the counterparty, the currencies bought and sold, the rate and the value date.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals
{: .help-meta}

### New FX Swap {#fx-deals-swaps-new}

Enters an FX swap: two linked contracts, a near leg and a far leg, entered and confirmed together.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals  
Tell Me also finds it as: *FX Swaps*, *Foreign Exchange Swaps*, *Back-to-Back*
{: .help-meta}

### FX Bulk Confirmations {#fx-deals-confirmations}

Confirms many unconfirmed FX contracts at once.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXConf`, FX deals: view and confirm
{: .help-meta}

### FX Bulk Settle and Close {#fx-deals-close}

Settles and closes many FX contracts at once on their value date.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: depends on what you do on the page
{: .help-meta}

### FX Daily Settlements {#fx-deals-daily-settlements}

Lists the FX contracts settling on a day and prints the settlement letter to each counterparty.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Daily Settlements*, *Settlement Letter*
{: .help-meta}

### FX Contracts Import {#fx-deals-import}

Imports FX contracts from a workbook. You review the imported contracts before they are saved as one batch.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals  
Tell Me also finds it as: *Contract Import*, *Import FX Contracts*, *FX Batch*
{: .help-meta}

## FX internal contracts

### FX Internal Contracts {#fx-internal-deals}

Lists your FX internal contracts: deals between the treasury and your own business units, which cover their exposures.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Foreign Exchange Internal Contracts*, *FXT*
{: .help-meta}

### New FX Internal Contract {#fx-internal-deals-new}

Enters a new FX internal contract with one of your units.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals
{: .help-meta}

### Split FX External Contract {#fx-internal-deals-split}

Splits an external FX contract into internal contracts for the units it covers.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals  
Tell Me also finds it as: *Split External Contract*, *Foreign Exchange External To Internal Contract Split*
{: .help-meta}

### FX Internal Split Close {#fx-internal-deals-split-close}

Closes part of an internal contract, splitting off the amount delivered.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXClose`, FX deals: close deals  
Tell Me also finds it as: *Split Close*, *Foreign Exchange External To Internal Split Contract Closing*
{: .help-meta}

### FX Internal Bulk Confirmations {#fx-internal-deals-confirmations}

Confirms many unconfirmed internal contracts at once.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXConf`, FX deals: view and confirm  
Tell Me also finds it as: *Foreign Exchange Internal Bulk Contract Confirmation*
{: .help-meta}

## FX options

### FX Option Contracts {#fx-options}

Lists your FX option contracts by status: unconfirmed, open, exercised, expired and history. From here you view, confirm, modify, delete, expire and exercise options.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *Foreign Exchange Option Contracts*
{: .help-meta}

### New FX Option {#fx-options-new}

Enters a new FX option: buy or sell, call or put, the currencies, strike, expiry and premium. When you leave an interest rate at 0, Calculate Premium reads it from the yield curve chosen for its currency.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FONew`, FX options: enter new contracts
{: .help-meta}

### Link FX Options {#fx-options-combo}

Links FX options into a combination, such as a collar, so they are viewed and confirmed together.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FONew`, FX options: enter new contracts  
Tell Me also finds it as: *Barriers*
{: .help-meta}

### FX Option Valuation {#fx-options-valuation}

Values your FX options on a date with the Black-Scholes model, using market rates, volatility and yield curves.

Menu: **Contracts › Reporting**  
Permission: depends on what you do on the page  
Tell Me also finds it as: *FX Option Revaluations*
{: .help-meta}

### FX Options Pay Off Diagram {#fx-options-pay-off-diagram}

Draws the pay-off of an option or combination of options across a range of exchange rates.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FOConf`, FX options: view and confirm unconfirmed contracts  
Tell Me also finds it as: *Pay Off Diagram*
{: .help-meta}

## Market data

### FX Rates {#fx-rates}

Enters FX spot rates and forward points, by date. Revaluations and reports read them.

Menu: **Market Data › Market Data Import**  
Permission: `BSMarket_Values`, Base system: market values  
Tell Me also finds it as: *Foreign Exchange Rates*, *Forward Points*
{: .help-meta}

### FX Rates Import {#fx-rates-import}

Imports FX spot rates and forward points from a workbook.

Menu: **Market Data › Market Data Import**  
Permission: `BSMarket_Values`, Base system: market values  
Tell Me also finds it as: *Rates Import*
{: .help-meta}

## Set-up

### FX Descriptions {#fx-descriptions}

Maintains the descriptions (types) of FX contract.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FXEntry`, FX deals: enter new deals  
Tell Me also finds it as: *FX Contract Descriptions*
{: .help-meta}

### FX Currency Pairs {#fx-rates-currency-pairs}

Maintains the currency pairs you quote, and how each pair's rate is shown.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `BSMarket_Values`, Base system: market values
{: .help-meta}

### FX Option Descriptions {#fx-options-descriptions}

Maintains the descriptions of FX option contract.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FONew`, FX options: enter new contracts  
Tell Me also finds it as: *Contract Descriptions*
{: .help-meta}

### FX Option Transaction Types {#fx-options-transaction-types}

Maintains the transaction types of FX options.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FONew`, FX options: enter new contracts
{: .help-meta}

### FX Option Limit Periods {#fx-options-limit-periods}

Maintains the periods FX option limits are measured over.

Menu: **Contracts › Foreign Exchange Processing**  
Permission: `FONew`, FX options: enter new contracts  
Tell Me also finds it as: *FX Limit Periods*
{: .help-meta}

## Reports: FX contracts

### FXX Transaction List {#reports-fx-transaction-list}

Lists FX contracts for the period and filters you choose.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Transaction List*, *Transaction List*
{: .help-meta}

### FX Open Position Report {#reports-fx-open-position}

Your open FX position on a date, revalued at market rates.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Position Report*, *Open Position*, *FX Revaluation*
{: .help-meta}

### FX Open Position Summary {#reports-fx-position-summary}

A summary of your open FX position by currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Position Summary*, *FX Position Summary*, *Net FX Position*
{: .help-meta}

### FXX Reval Summary Report {#reports-fx-revaluation-summary}

A summary of the revaluation of FX contracts maturing in a range of value dates.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Reval Summary*, *Revaluation Summary*, *Summary Revaluation Report*
{: .help-meta}

### FXX Revaluation Report {#reports-fx-revaluations}

Revalues each FX contract, with the gain or loss discounted on the yield curve.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FXX Revaluations*, *NPV P/L*, *Discounted Revaluation*
{: .help-meta}

### FX Nett Exposure Report {#reports-fx-exposure}

Your nett FX exposure by currency and period, from confirmed and unconfirmed contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Exposure*, *Nett Exposure*, *NPV Exposure*
{: .help-meta}

### FX Graph External Exposure {#reports-fx-exposure-graph}

A chart of your external FX exposure by currency and period.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX External Exposure Graph*, *Exposure Chart*
{: .help-meta}

### FX Graph Nett Exposure {#reports-fx-nett-exposure-graph}

A chart of your nett FX exposure.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Nett Exposure Graph*, *Nett Exposure Chart*
{: .help-meta}

### FX Risk Valuation {#reports-fx-risk-valuation}

Revalues FX contracts and options at shifted rates, to show how their value changes as rates move.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Value at Risk*, *Risk Valuation*, *Spot Sensitivity*
{: .help-meta}

### FXX Monthly Cashflows Report {#reports-fx-monthly-cashflows}

FX cash flows by month, from external and internal contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Monthly Cashflows*, *FX Cashflows*, *Cashflows by Month*
{: .help-meta}

### FXX Cheque Requisition Form {#reports-fx-cheque-requisition-form}

A cheque requisition form for FX contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Cheque Requisition*, *FX Cheque Requisition*, *FX Settlement Payments*
{: .help-meta}

### FX Register: Position Covered {#reports-fx-position-covered}

The FX register of external contracts and how far they are covered.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Position Covered*, *FX Register*, *Register of Position Covered*
{: .help-meta}

### FX Register: Daily Activities {#reports-fx-daily-activities}

The FX register of the day's activity, from the audit trail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Daily Activities*, *FX Daily Activity*, *Daily Activity Register*
{: .help-meta}

### FX Transaction Audit Report {#reports-fx-audit}

The FX audit trail: every change to FX contracts, with amounts in your home currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Audit*, *Transaction Audit*, *FX Audit Trail*
{: .help-meta}

### FX Transaction Report {#reports-fx-transaction}

FX transactions by docket and date, with totals.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Transactions by Docket*, *FX Actions*
{: .help-meta}

### FX Transaction Report (Email) {#reports-fx-unit-transactions}

FX transactions from the audit trail, by unit.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Transaction Report by Unit*, *FX Email Report*, *Unit Pays or Receives*
{: .help-meta}

### FXX FXT Transactions {#reports-fx-fxx-fxt-transactions}

External FX contracts not covered internally, with the internal contracts that cover the others.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *External and Internal Transactions*, *FXT Transactions*, *Internal FX Cover*
{: .help-meta}

### FX Transactions Maturing Within Next 5 Days {#reports-fx-maturing}

FX contracts maturing within the next five days.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Maturing Transactions*, *FX Maturities*, *Due Within 5 Days*
{: .help-meta}

### FX Register: FX Payments {#reports-fx-interest-payments}

The interest on the money market contracts, the net interest to pay on the swaps, and the FX contracts, by maturity.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Interest Payments*, *Interest Payments Register*, *FX Payments*
{: .help-meta}

### FX Register: Summary of Exposures {#reports-fx-exposure-summary}

For each foreign currency, the interest on the money market contracts and the swaps beside the FX contracts, FX options and bank balances that hedge it, with the percentage hedged.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Summary of Exposures*, *FX Exposure Summary*, *Percentage Hedged*
{: .help-meta}

### FX Spot Rate History {#reports-fx-spot-rate-history}

The history of FX spot rates for the currencies and dates you choose.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Spot Rate History*, *Historical Spot Rates*, *FX Rates History*
{: .help-meta}

### FXX, FXT and FXP Open Position Report {#reports-fx-fxx-fxt-fxp-open-position}

The open position of external, internal and option contracts together.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Option Open Position*, *Open Position with Options*, *FXP Open Position*
{: .help-meta}

### FX Cashflows Data {#reports-fx-cashflows-data}

FX cash flows as plain rows, for sending to Excel.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Cashflow Data Sheet*, *FX Cashflows to Excel*
{: .help-meta}

### FX Delivered Contracts Data {#reports-fx-delivered-data}

Delivered (closed) FX contracts as plain rows, for sending to Excel.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Closed Data*, *Closed FX Contracts*, *Settled FX Contracts*
{: .help-meta}

### FX Graph External Cashflows {#reports-fx-cashflow-graph}

A chart of external FX cash flows by period.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Cashflow Graph*, *FX Cashflow Chart*, *External Cashflows by Month*
{: .help-meta}

## Reports: internal contracts

### FXT Transaction List {#reports-fx-internal-transaction-list}

Lists FX internal contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Internal Transaction List*, *FXT Contracts*, *Internal FX Contracts*
{: .help-meta}

### FXT Revaluation Report {#reports-fx-internal-revaluations}

Revalues FX internal contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Internal Revaluation*, *FXT Revaluations*, *Internal FX Gain or Loss*
{: .help-meta}

### FX Register: Internal Position {#reports-fx-internal-position}

The register of internal FX positions.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Internal Position*, *Register of Treasury FX Positions*, *FXT Register*
{: .help-meta}

### FX Graph Internal Cashflows {#reports-fx-internal-cashflow-graph}

A chart of internal FX cash flows by period.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Internal Cashflow Graph*, *Internal Cashflows by Month*
{: .help-meta}

### FXT Internal Exposure {#reports-fx-internal-exposure}

The FX exposure from internal contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Internal Exposure*, *Internal Exposure*
{: .help-meta}

### FX Graph Internal Exposure {#reports-fx-internal-exposure-graph}

A chart of the FX exposure from internal contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Internal Exposure Graph*, *Internal Exposure Chart*
{: .help-meta}

## Reports: FX options

### FX Options Transaction Report {#reports-fx-option-transactions}

Lists FX option contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Option Transactions*, *FXP Transaction List*, *Option Contracts Expiring*
{: .help-meta}

### FX Register: Options {#reports-fx-option-register}

The register of FX options.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Options Register*, *Register of Treasury FX Options*, *FXP Register*
{: .help-meta}

### FX Options Audit Report {#reports-fx-option-audit}

The FX option audit trail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Option Audit*, *FXP Audit Trail*, *Option Actions*
{: .help-meta}

### FX Options Open Position Report {#reports-fx-option-open-position}

The open position of FX options, valued on a date.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Option Position*, *FXP Open Position*, *Option Fair Value*
{: .help-meta}

### FX Options Revaluation Report {#reports-fx-option-revaluation}

The revaluation of FX options.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *FX Option Revaluation*, *FXP Revaluation Summary*, *Option Intrinsic Value*
{: .help-meta}
