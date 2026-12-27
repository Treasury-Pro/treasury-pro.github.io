---
title: General ledger
description: Set up how TreasuryPro produces journals for your ledger.
---

# General ledger

These pages set up how TreasuryPro produces general ledger journals from your treasury transactions: the ledger's details, the chart of accounts, and templates saying which accounts each transaction posts to. They are on the **Accounting** menu.

## Set-up

### General Ledger Setup {#general-ledger-setup}

Sets up how TreasuryPro produces general ledger journals: the ledger, periods and defaults.

Menu: **Accounting › GL Group**  
Permission: `GLSetupDetails`, General ledger: the set-up  
Tell Me also finds it as: *Setup*, *Edit General Ledger Details*
{: .help-meta}

### General Ledger Accounts Category {#general-ledger-account-categories}

Maintains the categories used to group general ledger accounts.

Menu: **Accounting › GL Group**  
Permission: `GLSetupDetails`, General ledger: the set-up  
Tell Me also finds it as: *Accounts Category*, *G/L Categories*
{: .help-meta}

### General Ledger Accounts {#general-ledger-accounts}

Maintains your chart of accounts: the general ledger accounts journals post to.

Menu: **Accounting › GL Group**  
Permission: `GL_CHARTACC`, General ledger: the chart of accounts  
Tell Me also finds it as: *Chart of Accounts*, *G/L Accounts*
{: .help-meta}

### General Ledger Journal Templates {#general-ledger-journal-templates}

Maintains journal templates: which accounts each kind of transaction posts to.

Menu: **Accounting › GL Group**  
Permission: `GLSetupDetails`, General ledger: the set-up  
Tell Me also finds it as: *Journal Templates*, *G/L Templates*
{: .help-meta}

### General Journal Mappings {#general-ledger-journal-mappings}

Says which debit and credit accounts each journal line posts to. Choose a journal template to see its mappings. Each mapping names a module, a journal type (trade date, value date, accrual and so on), the transaction action (for example, a new contract or an interest accrual) and the amount posted. It can be narrowed to a direction (buy or sell, lend or borrow), a transaction type, a unit and a currency (or, for banking, a bank account). When several mappings fit a line, the most specific one is used. **New** adds a mapping, and **Next** saves it and starts another for the same template. A template can't hold the same mapping twice.

Menu: **Accounting › GL Group**  
Permission: `GL_MAPPINGS`, General ledger: journal mappings (read to view, write to change)  
Tell Me also finds it as: *General Journal Mappings*, *Edit GL Mapping*
{: .help-meta}

## Journals

### General Ledger Journals {#general-ledger-journals}

Creates the general ledger journals for a period from the mappings of a journal template. Choose the template and the run period (it starts the day after the last saved batch), then **Create**. The journals appear in the grid and any exceptions (transactions without a mapping, or with no exchange rate) are listed above it. **Save** stores them as a batch and moves the run period on; the accruals and revaluations of the last batch are reversed in the next one. Enter a docket in **For Docket** and choose **View** to see one contract's journals without saving them. **Load History Journals** shows a saved batch, and **UnSave** deletes it. TreasuryPro makes the Money Market journals so far; a run lists the other modules it does not make yet.

Menu: **Accounting › GL Group**  
Permission: `GL_RUN`, General ledger: run journals (read to view, write to create, save and delete)  
Tell Me also finds it as: *General Journals*, *Create/Edit GL*
{: .help-meta}
