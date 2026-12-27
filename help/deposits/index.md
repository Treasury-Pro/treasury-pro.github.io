---
title: Deposits
description: Deposits held for investors, their accounts, rates, payments and tax.
---

# Deposits

The Deposits module manages deposits that investors place with you: the investors and their investment accounts, the rates you offer, the deposits themselves, and the interest and maturity payments made to investors, with the tax withheld.

To take a new deposit for a new investor, open the account first with **New Deposit Account**, then enter the deposit with **New Deposit Contract**.

## Contracts

### Deposit Contracts {#deposits}

Lists the deposits investors hold with you, by status. From here you view, modify and release contracts, and print confirmations and statements.

On an at-call account, **Call +/-** adds an amount to the account or withdraws one at an effective date in its current period (permission `DPCall`). The interest to that date is held and paid with the period's interest, a withdrawal is paid to the investor's settlement account, and the account takes the rate for its new balance.

**Payout** closes a contract at an effective date in its current period (permission `DPPayout`). The interest to that date and any interest held are paid, or added to the balance first when an at-call account's type does not pay interest, and the principal is paid to the investor. Paying out a term deposit before its maturity also needs `DPEarly`, and takes a penalty, which is deducted from the principal paid.

**Roll Back** (permission `DPUndo`) undoes a contract's actions: enter the date to undo from, and every action effective on or after it is cancelled, with its movements and any payments not yet made, and the contract returns to how it was before them. It cannot undo past a payment already made to the investor. **Delete** (permission `DPDELETE`) removes a contract entered in error; its history is kept but made inactive.

**Partial** pays out part of a term deposit before its maturity (permissions `DPSwitch` and `DPEarly`). Enter the effective date, in the current interest period, and the amount to withdraw; it is paid to the investor and the contract continues with the rest. The period's interest is calculated on the remaining amount, and no penalty is taken.

**Switch** splits a contract at an effective date in its current interest period (permission `DPSwitch`, and `DPEarly` for a term deposit before its maturity). Enter the amount to switch into a new contract and the amount to withdraw; the rest stays in the contract, at the rate for its new amount. The amount withdrawn is paid to the investor, and the amount switched opens a new contract for the same investor, rates group and currency, starting on the effective date: choose its transaction type and term as for a new contract. Leaving nothing in a term deposit closes it. For an at-call account, the interest to the effective date is credited first and can be switched or withdrawn too; an at-call account must keep some balance (use Payout to close it). A term deposit can be charged a penalty, either a typed amount or the net past overpayment (the interest already paid beyond what the amounts taken out would have earned over a shorter term), taken at the effective date or from the retained contract at its next interest date.

**Split** moves part of a contract to another investor (permission `DPSplit`). Choose the investor and the amount to move: a new contract is opened for that investor with the same transaction type, rate, terms and interest period, and the rest stays in the original contract, at the rate for its new amount. A term deposit splits at the start of its current interest period; an at-call account at the effective date you enter, within the current period. Moving the whole amount closes the original contract.

**Renew** replaces a matured term deposit with a new contract (permission `DPRenew`). It is offered on a term deposit in its last period, and can be used once the quarter run has paid that period's interest. The new contract keeps the investor, rates group, unit and currency and starts on the maturity date; choose its transaction type, amount and term as for a new contract. If the new amount is less than the matured amount, the difference is paid to the investor.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPView`, Deposits: the contracts window  
Tell Me also finds it as: *Deposits*, *Investor Deposits*, *DP Contracts*, *Cheques Paid*, *Movements*
{: .help-meta}

### New Deposit Contract {#deposits-new}

Enters a new deposit for an investment account: the type, amount, term, rate and how interest is paid.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPADDINVESTOR`, Deposits: new contracts  
Tell Me also finds it as: *DP New Contract*, *Investor Deposit Entry*
{: .help-meta}

### Deposits Inquiry {#deposits-inquiry}

Looks up an investor's accounts and deposits, with their balances and history.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPView`, Deposits: the contracts window  
Tell Me also finds it as: *DP Inquiry*, *Deposit Enquiry*, *Investor Inquiry*
{: .help-meta}

### Deposit Payments {#deposits-payments}

Pays interest and maturing deposits: choose what is due, then print the cheques and payment lists or create a direct entry file for your bank.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPRunPay`, Deposits: the payments  
Tell Me also finds it as: *Payments*, *DP Payments*, *Payments Pool*, *Direct Entry*, *ABA File*, *Cheques*
{: .help-meta}

### Deposits End of Year Interest Notice {#deposits-interest-notices}

Prints the end of year interest statement: a page for each investor with each deposit's interest in the dates chosen, the withholding tax and the amount paid, and the totals. Choose the dates (the To date is the end of the financial year the statement names) and one investor or all. The interest is the movements on the ledger codes marked as taxable interest.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPStatement`, Deposits: end of year interest notices  
Tell Me also finds it as: *YTD Interest Notice*, *End of Year Interest Statement*, *Annual Interest Statement*, *DP Interest Notice*
{: .help-meta}

### Deposits Quarter Run {#deposits-quarter-run}

Runs the deposits' interest and maturities to the effective run date: it accrues interest (cutting a period where a rate changes mid-term), reinvests or pays out the interest due, and renews, transfers to the investor's at-call account or pays out each deposit that has matured. Choose the run date (you are asked again when it is more than 14 days from today) and, optionally, a single docket, then Start. The run makes passes until one finds nothing to do; each pass is kept as a whole or not at all, and Cancel rolls back the pass under way. The run is refused while a deposit has no investor, rate type or transaction type.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPQTRUN`, Deposits: quarter run  
Tell Me also finds it as: *Quarter Run*, *Interest Run*, *DP Quarter Run*, *Interest Accrual*, *Renewals*
{: .help-meta}

### Deposits Held at Maturity {#deposits-held-at-maturity}

Lists the term deposits that have matured and been held by the quarter run, for example because they had no maturity action or their maturity action was Hold. Tick the contracts, choose a new maturity action (a transaction type to renew into, Pay or Hold) and select Reset; the next quarter run then acts on them. Each change is recorded in the contract's audit trail.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPClosed`, Deposits: contract close  
Tell Me also finds it as: *Contract Close*, *Reset Maturity Action*, *Contracts Held at Maturity*, *DP Contract Close*
{: .help-meta}

### Deposit Exports {#deposits-exports}

Makes the files the deposits send outside TreasuryPro. **Maturing Letters** downloads, as a CSV file for Excel or a mail merge, the contracts of a rates group (or of every group) maturing between the dates given, each with the investor's name and default address, the contract's maturity action and the rate that action's type would pay on the amount. The DeskBank payment file of the direct debit payments is made on the Deposit Payments page, with **Direct Entry File**. The tax office files (the TFN report and the AIIR file) are not made by TreasuryPro, because it never reads the investors' tax file numbers.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPIMEX`, Deposits: exports  
Tell Me also finds it as: *Exports*, *Maturing Deposit Letter*, *Maturing Security Letter*, *DP Exports*
{: .help-meta}

### Deposit Statements {#deposits-statements}

Prints account statements for several deposits. Choose the **Target**, Deposits or Investors, and a docket or an investor in **Selection** (or All); the open deposits chosen are listed, each with **Preview** and **Send to Excel** for its statement. A statement covers the **From** and **To** dates given; with From left empty it starts on the deposit's own start date, and To is today unless you change it. Tick **Closed Deposits** to choose from the deposits that have been closed, for their final statements. A single deposit's statement is also on its contract page.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPView`, Deposits: the contracts window  
Tell Me also finds it as: *Statements*, *Account Statements*, *DP Statements*
{: .help-meta}


## Investors and accounts

### Investment Accounts {#deposits-accounts}

Maintains investment accounts: who owns each account, its addresses, settlement accounts and tax details. Tax file numbers are never shown.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *Investors*, *Deposits Investment Accounts*, *DP Investors*
{: .help-meta}

### New Deposit Account {#deposits-accounts-new}

Opens a new investment account in one step, with its investors, address and settlement account.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *DP New Account*, *Add Account*
{: .help-meta}

### Deposit Investors {#deposits-investors}

Maintains investors (the people and companies who own accounts) and which accounts each one owns.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *Co-Investors*, *Tax Records*, *DP Investors*
{: .help-meta}

### Investor Types {#deposits-investor-types}

Maintains the types of investor, such as individual, company or trust.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *DP Investor Types*
{: .help-meta}

### Deposit Addresses {#deposits-addresses}

Maintains investors' addresses and which accounts use them.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *DP Address*
{: .help-meta}

### Deposit Settlement Accounts {#deposits-settlement-accounts}

Maintains the bank accounts deposits are paid to, and which investment accounts use them.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPMODINVESTOR`, Deposits: the investment accounts and investors  
Tell Me also finds it as: *DP Settlement*, *Settlement Account*
{: .help-meta}

## Rates and set-up

### Deposit Rates {#deposits-rates}

Updates the interest rates offered on deposits, by rate group, range and term.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPRATES`, Deposits: rates  
Tell Me also finds it as: *Rates Update*, *DP Rates*, *Investor Rates*
{: .help-meta}

### Deposit Transaction Types {#deposits-setup-transaction-types}

Maintains the types of deposit and how each one behaves, such as its terms, minimum amount and interest payment.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *DP Transaction Types*, *Deposits*, *Investor Deposits*
{: .help-meta}

### Deposit Rate Ranges {#deposits-setup-rate-ranges}

Maintains the amount ranges that rates are set for.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *Rates Range*, *DP Rate Ranges*
{: .help-meta}

### Deposit Rate Groups {#deposits-setup-rate-groups}

Maintains rate groups: which deposit types and amount ranges share a rate table.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *Rates Groups*, *DP Rate Groups*
{: .help-meta}

### Tax Office Reporting Setup {#deposits-setup-tax-office-reporting}

Sets up your reporting of investors' interest to the tax office.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *ATO Setup*, *AIIR*, *Australian Taxation Office*, *DP Tax Office*
{: .help-meta}

### Deposits Payout Account Setup {#deposits-setup-payout-account}

Sets up the bank account the deposits are paid out of (its bank, BSB and account number, and a contact) and the DeskBank file parameters: the user name, user number, entry description and remitter name. The direct entry file made on the Deposit Payments page uses them, with this account as its trace account.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *Payout Account*, *DeskBank Parameters*, *Direct Entry Setup*, *DP Payout Account*
{: .help-meta}

### Withholding Tax Rates {#deposits-setup-withholding-tax}

Sets the withholding tax rate of each country, as a percentage. An investor who has quoted a tax file number has no tax withheld. A non-resident investor's interest is taxed at their tax country's rate, or at Australia's (AU) when their country has none; a resident who has not quoted a tax file number is taxed at Australia's rate. Each country has one rate. Select **New** to add a country, and **Save** to keep the changes.

Menu: **Contracts › Short Term Debt/Investments**  
Permission: `DPAdmin`, Deposits: the set-up screens  
Tell Me also finds it as: *Withholding Tax*, *Non-Resident Withholding Tax*, *DP Withholding Tax Rates*
{: .help-meta}

## Reports

### Deposit Transaction List {#reports-deposits-transaction-list}

Lists deposit contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Transaction List*, *Deposits Report*, *Deposit Contracts Report*
{: .help-meta}

### Deposit Position Report {#reports-deposits-position}

Your deposit position on a date, from the audit trail.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Position*, *Deposits Position*, *Deposits Held*
{: .help-meta}

### Deposit Audit List {#reports-deposits-audit}

The deposit audit trail: every change to contracts.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Audit*, *Deposit Action List*, *Deposits Audit Trail*
{: .help-meta}

### Deposit Accrued Interest Report {#reports-deposits-accrual}

Interest accrued on deposits over a period.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Accrual*, *Accrued Interest Report*, *Deposits Accrued Interest*
{: .help-meta}

### Deposit Movements {#reports-deposits-movement}

The deposit movements effective in the period, by currency and the deposit transaction that made them, with each movement's ledger code, debit, credit and tax withheld, and each currency's totals, net and number of items. Choose one line for each movement or one for each ledger code of a deposit, and untick Show Details to print only the totals. Filter by investor, unit, type, ledger code and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Movements*, *Deposit Movement Report*, *Ledger Movements*
{: .help-meta}

### Deposit Period Movement Report {#reports-deposits-period-movement}

Each unit's deposit movements and payments in the period, one line for each date, with columns for principal and interest withdrawals, withholding tax, penalty amounts, total banking and the term and on-call interest credited, and the date's movement. Each unit has its totals; the unit total's Movement is the running total from the start of the report, as in the Access edition. Filter by unit.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Period Movement*, *Movement Report*, *Daily Movements by Unit*
{: .help-meta}

### Current Deposits Report {#reports-deposits-current}

The deposit contracts paying in the period, by currency and investor number, with each one's payment instruction (DD or CHQ), rate group, rate, type, principal, report group and dates, and each currency's principal. Clear Show Details to print only the currency totals. Filter by investor, unit, type and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Current*, *Current Deposits*, *Deposits by Currency*
{: .help-meta}

### Deposit Period Movement Breakup Report {#reports-deposits-period-movement-breakup}

Each unit's deposit movements and payments in the period one by one, by ledger level, date and investor, with the investor number and name, the transaction and the amount, and totals for each date, level and unit. Movements are chosen by the date they were processed and payments by the date paid. Filter by unit.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Period Movement Breakup*, *Movement Breakup*, *Movements by Investor*
{: .help-meta}

### Deposit Audit Balance Report {#reports-deposits-audit-balance}

Each currency's deposit balance from the audit trail: the openings (new, reinvested and rate changes) less the closings dated before the first date, the same before the last date, and the net movement between them, with the totals of every currency. Tick By Action Date to take the dates the actions were entered instead of their effective dates. Filter by investor, unit, type, action and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Audit Balance*, *Deposit Balances*, *Opening and Closing Balance*
{: .help-meta}

### Deposit Expiry Notice {#reports-deposits-expiry-notices}

A letter to each investor whose deposit is marked Reminder and matures in the dates chosen, one page each, in maturity order. The letter is dated the day it is printed and gives the account number, expiry date, amount, the current interest period's interest and the total for reinvestment, and says whether the interest runs to the end of the term or the quarter. It tells the investor that the deposit is reinvested for a similar term unless they ask in writing for a refund.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *Term Deposit Expiry Notice*, *Deposit Reminders*, *Maturity Letters*
{: .help-meta}

### Deposit Minors TFN Report {#reports-deposits-minors-tfn}

The resident individual investors who quote the tax file number exemption *Investor Under 16* and are 16 or under, with their investor number, address and date of birth. The age is counted in calendar years, so an investor who turns 17 later this year is still listed; an investor with no date of birth is not. The tax file number itself is not printed.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP TFN Exception*, *Investors Under 16*, *TFN Exemption*
{: .help-meta}

### Deposit Accrued Interest Payments {#reports-deposits-accrual-current}

Each deposit's interest for its whole interest period, for the periods paying in the dates chosen, with the tax withheld (no tax file number, or other), the payment and whether it is paid by direct debit or cheque, by currency and investor number with the currency's totals. Untick Show Details for the totals alone. Filter by investor, unit, type and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Accrual Current*, *Accrued Interest*, *Deposit Interest Withheld*
{: .help-meta}

### Deposit Accrued Interest Report as At {#reports-deposits-accrual-as-at}

The interest accrued at a date on each deposit interest period running then (started on or before the date, finishing after it): the days accrued, the principal, rate and interest payment, the income (the interest and the period's accumulations) and the tax withheld, by currency and unit with their totals. Untick Show Details for the totals alone. Filter by investor, unit, type and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Accrual As At*, *Accrued Interest As At*, *Deposit Accrual*
{: .help-meta}

### Deposit Balances Statistics by Size {#reports-deposits-balance-statistics}

The deposit contracts counted and summed by size of account, from up to $5 to over $100,000 (each thousand dollars from $1,000 to $100,000), with each size's share of the number of accounts and of the amount held, and the totals. The report has no options.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Balance Statistics*, *Balances by Size*, *Account Size*
{: .help-meta}

### Deposit Cashflow Report {#reports-deposits-cashflow}

The open deposit contracts whose interest period ends between the two dates, by month: each contract's next interest, shown as a reinvestment when the type capitalises it or a payout when it pays it, with each month's totals and the report's. Filter by investor, unit, type, interest payment and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Cashflow*, *Deposit Cashflow*, *Interest Cashflow*
{: .help-meta}

### Deposit Ledger Codes Report {#reports-deposits-ledger-codes}

The deposit ledger codes: each code's description, whether it is a credit (cr) or a debit (dr), and whether its interest is taxable. The report has no options.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Ledger Codes*, *Ledger Codes List*
{: .help-meta}

### Deposit Short Trial Balance {#reports-deposits-short-trial-balance}

The open deposit contracts by unit and transaction type: the number of accounts on file, the balances held and the interest projected to the end of the current quarter (each contract's interest to its period's finish or the quarter's end, whichever is first, with its calls' interest), with each unit's totals and the report's. Filter by unit.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Short Trial Balance*, *Trial Balance*, *Projected Interest*
{: .help-meta}

### Deposit Payments Pool Report {#reports-deposits-payments}

The deposit payments due by the end of the period, unpaid and paid, by currency, investor and the movement each pays: the movement's interest, tax withheld and amount, each payment's settlement record (pay date, cheque, account, when it was paid or cancelled) and each movement's deposit record. Each currency's totals divide the payments into paid before, in and after the period, owed, unpaid, unlisted and cancelled. Untick Show Settlement Records or Show Deposit Records for a shorter report. Filter by investor, unit, type and currency.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Payments Pool*, *Payment Report*, *Deposit Payments*
{: .help-meta}

### Deposit Maturity by Month {#reports-deposits-maturity-by-month}

Deposits maturing in each month, by type.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Maturity*, *Maturity By Month*, *Deposits Maturing*
{: .help-meta}

### Deposit Projected Maturity {#reports-deposits-projected-maturity}

Deposits by report group and the period they mature in (six-monthly to start with; choose annual to daily periods and the date they start from), with each period's principal, lowest, highest and average rate and number of investments. Deposits with no maturity date are listed first; deposits maturing before the date are left out.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Projected Maturity*, *Projected Maturity By Six Months*, *Maturity By Period*
{: .help-meta}

### Deposit Withheld Tax Report {#reports-deposits-withholding-tax}

Tax withheld from investors' interest over a period, by unit.

Menu: **Contracts › Reporting**  
Permission: `RPManager`, Reports: the Report Manager  
Tell Me also finds it as: *DP Withholding Tax*, *Withheld Tax Report*, *Deposits Withholding Tax*
{: .help-meta}
