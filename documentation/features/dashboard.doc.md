# Dashboard Feature

## Overview

The **Dashboard** is the application's home page and provides a quick overview of the system's daily, weekly, and monthly activity.

---

## UI Requirements

### Overview Tabs

At the top of the page, display three overview tabs:

- Today
- Weekly
- Monthly

Switching between tabs should update all dashboard statistics and table data based on the selected period.

---

### Summary Cards

Display the following five summary cards:

1. Bills Total
2. Balance Total
3. Returns Total
4. Patients Count
5. Doctors Count _(optional if implemented)_

---

### Transactions Table

Display a table containing all bills for the selected period.

Each row should include:

- Bill Number
- Patient Name
- Bill Type
- Total Amount
- Payment Status
- Created Date

---

## Business Logic

### Bills Total

Display the total number of bills created during the selected period.

**Calculation**

```
Bills Total = COUNT(all bills)
```

---

### Balance Total

Display the total amount collected from all bills during the selected period.

**Calculation**

```
Balance Total = SUM(bill.totalPrice)
```

---

### Returns Total

Display the total number of return bills.

**Calculation**

```
Returns Total = COUNT(bills WHERE type = "return")
```

---

### Patients Count

Display the total number of sale bills.

**Calculation**

```
Patients Count = COUNT(bills WHERE type = "sale")
```

> Each sale bill represents one patient visit.

---

## Transactions Table Behavior

The transactions table should display all bills for the selected period.

Selecting another overview tab (Today, Weekly, Monthly) should refresh the table using the corresponding date range.

---

## Navigation

When the user clicks a row in the transactions table:

- Navigate to the Bill Details page.
- Load the selected bill.
- Display all bill information.

---

## Bill Details Behavior

All input fields must be **read-only**, except the **Bill Type** field.

If the user changes the bill type:

- Do **not** update the existing bill.
- Create a **new bill** in the database.
- Preserve the original bill for audit history.
- The new bill should reference the original bill if supported by the data model.

---

## Acceptance Criteria

- Dashboard is the application's start page.
- Three overview tabs are available (Today, Weekly, Monthly).
- Statistics update based on the selected period.
- Transactions table updates with the selected period.
- Clicking a bill opens its details.
- Bill details are read-only except for the Bill Type field.
- Changing the Bill Type creates a new bill instead of modifying the existing one.
