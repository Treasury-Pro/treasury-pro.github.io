---
title: Administration
description: Set up your organisation, counterparties, limits, users and permissions.
---

# Administration

Administration is where you set TreasuryPro up for your organisation: your treasury's details and units, the reference lists every module uses, the counterparties you deal with and the limits you deal within, and who may do what.

Most of these pages are on the **Admin** menu. You need the permission shown with each page; an administrator gives permissions on **User Permissions**.

## Your organisation

### Treasury Details {#admin-treasury-details}

Records your treasury's own details: its name, address, home currency and the other settings every module uses.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables  
Tell Me also finds it as: *Treasury*
{: .help-meta}

### Units {#admin-units}

Maintains your business units (the companies or divisions that own contracts and bank accounts), with their contacts and addresses.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Address Types {#admin-address-types}

Maintains the kinds of address a unit contact can have, such as postal, street or registered office. You can also reach it from the **Units** page.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables  
Tell Me also finds it as: *Units*, *Contact Addresses*
{: .help-meta}

### Internal Contacts {#admin-internal-contacts}

Maintains your own staff as contacts: the dealers, approvers and signatories named on contracts and confirmations.

Menu: **Admin › Users**  
Permission: `BSInternalCont`, Base system: internal contacts
{: .help-meta}

### Accounting Periods {#admin-accounting-periods}

Opens and closes accounting periods. Contracts cannot be entered or changed in a closed period.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Holiday Calendar {#admin-holiday-calendar}

Maintains public holidays for each country or financial centre. TreasuryPro uses them to move maturity, roll and payment dates to a business day. You can import holidays from a workbook or an Outlook calendar file.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables  
Tell Me also finds it as: *Holidays*
{: .help-meta}

## Reference lists

### Banks {#admin-banks}

Maintains the list of banks used for bank accounts and settlement instructions.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Exchanges {#admin-exchanges}

Maintains the exchanges that futures and equities trade on.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Global Groups {#admin-groups}

Maintains global groups, the groupings used to report on and limit institutions together.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Countries {#admin-countries}

Maintains countries and their codes.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### States {#admin-states}

Maintains the states and provinces of each country, used in addresses.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

### Currencies {#admin-currencies}

Maintains the currencies you deal in: code, name, decimal places and the conventions used to calculate interest.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables
{: .help-meta}

## Counterparties

### Institutions {#admin-institutions}

Maintains institutions: the banks, brokers, borrowers and other counterparties you deal with. An institution's short name is its key and cannot be changed once saved.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties  
Tell Me also finds it as: *Counter-Parties*
{: .help-meta}

### Institution Types {#admin-institution-types}

Maintains the types used to classify institutions, such as bank, broker or related company.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties  
Tell Me also finds it as: *Counter-Party Types*
{: .help-meta}

### External Contacts {#admin-external-contacts}

Maintains the people you deal with at each institution.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### Standard Settlement Instructions {#admin-settlement-instructions}

Maintains standard settlement instructions (SSIs): the accounts each institution pays and receives through, for each currency.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties  
Tell Me also finds it as: *SSI*
{: .help-meta}

### Fee Records {#admin-fee-records}

Maintains the fees each institution charges, for use when contracts and cash book entries are processed.

Menu: **Admin › Counter-Parties**  
Permission: `BSBanking`, Base system: banking set-up  
Tell Me also finds it as: *Fees Processing*
{: .help-meta}

### Transaction Percentage {#admin-transaction-percentages}

Maintains the percentages applied to transactions by institution and transaction type.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### Credit Facilities {#admin-credit-facilities}

Maintains credit facilities with each institution: limits, terms, fees and the contracts drawn under them. You can print a facility confirmation from here.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### Credit Ratings {#admin-credit-ratings}

Records each institution's credit rating history. Saving a rating also updates the institution's current rating.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

## Limits

### Global Limits {#admin-global-limits}

Maintains global limits: how much you may have outstanding with each institution or group, overall and by subsidiary, instrument and currency.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### Limit Utilisation {#admin-limit-utilisation}

Shows how much of each global limit is used by your open contracts, and recalculates the utilisation.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### Run Limit Initialisation {#admin-limit-initialisation}

Recalculates every global limit's utilisation from scratch, from all open contracts.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

### View Initialisation Errors {#admin-limit-initialisation-errors}

Lists the contracts that could not be counted the last time limits were initialised, so you can correct them. You can print the list.

Menu: **Admin › Counter-Parties**  
Permission: `BSParties`, Base system: counterparties
{: .help-meta}

## Users and security

### Users {#admin-users}

Maintains TreasuryPro users and links each one to the account they sign in with. Each user can also be given an email address, such as name@example.com, so TreasuryPro can send them email. The address is checked as you type: enter one plain address, without a name or a second address, and Save stays unavailable until it is valid. Clear the box and save to remove it. Users who have a TreasuryPro password sign in with their email address or their network account, so no two of them may share one; users who sign in otherwise may share an address, such as a team mailbox.

The **Active** tick decides whether a user can sign in. After ten wrong passwords (or the number set in Security Settings) TreasuryPro makes the user inactive and tells them to contact their administrator. To let them back in, tick **Active** and select **Save**. You cannot make yourself inactive.

**TreasuryPro Password** gives a user a password, or changes or removes it. The user needs an email address or a network account first.

Menu: **Admin › Users**  
Permission: `BSUsers`, Base system: maintain users  
Tell Me also finds it as: *User Details*
{: .help-meta}

### User Permissions {#admin-user-permissions}

Sets what each user may do: no access, read only, or read and write, for each permission. See [Permissions](../getting-started/permissions/).

Menu: **Admin › Users**  
Permission: `BSUsers`, Base system: maintain users  
Tell Me also finds it as: *Permissions*, *Rights*, *Security Rights*
{: .help-meta}

### Security Settings {#admin-security-settings}

Sets the password rules for users who sign in with a TreasuryPro password: length, complexity, expiry and lock-out.

Menu: **Admin › Users**  
Permission: `BSUsers`, Base system: maintain users  
Tell Me also finds it as: *Password Rules*
{: .help-meta}

## System

### System Options {#admin-system-options}

Maintains the system options that change how modules behave, such as default values and which checks are made.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables  
Tell Me also finds it as: *Options*
{: .help-meta}

### System Counters {#admin-system-options-counters}

Shows and sets the counters TreasuryPro uses to number contracts, dockets and other records.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables  
Tell Me also finds it as: *Counters*, *Docket Numbers*, *Record Counters*
{: .help-meta}

### Email {#admin-email}

Shows how TreasuryPro sends its own email (the email service and the address mail comes from) and sends a test email to check it. Administrators with write access to the set-up can send the test; it goes to your own address unless you change it. If the test doesn't arrive, look in your junk folder, then ask whoever installed TreasuryPro to check its email settings. Email is set up when TreasuryPro is installed, not on this page.

**Templates** lists the emails TreasuryPro sends, such as when a user's password changes or wrong passwords lock them out; select **Preview** to see one with sample details. **Sent Emails** lists the latest emails sent for your organisation, with whether each was sent, is waiting to be tried again, or failed. Users only receive these emails if their email address is entered on the **Users** page.

Menu: **Admin › Setup**  
Permission: `BSSetup`, Base system: set-up tables (write access to send a test)  
Tell Me also finds it as: *Test Email*, *Email Service*, *Send Test Email*
{: .help-meta}
