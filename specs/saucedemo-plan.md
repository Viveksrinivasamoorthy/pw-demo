# Test Plan from Excel

## Application Overview

Sauce Demo shopping site: https://www.saucedemo.com

## Test Scenarios

### 1. Scenarios from the Excel sheet

**Seed:** `tests/seed.spec.js`

#### 1.1 TC01: Valid user can log in

**Preconditions:** Sauce Demo login page is open

**Steps:**
  1. Enter username standard_user
  2. Enter password secret_sauce
  3. Click the Login button

**Expected Results:**
  - Products page opens
  - Six products are listed

#### 1.2 TC02: Locked out user cannot log in

**Preconditions:** Sauce Demo login page is open

**Steps:**
  1. Enter username locked_out_user
  2. Enter password secret_sauce
  3. Click the Login button

**Expected Results:**
  - An error message says the user is locked out
  - User stays on the login page

#### 1.3 TC03: Add one item to the cart

**Preconditions:** Logged in as standard_user

**Steps:**
  1. Click Add to cart on Sauce Labs Backpack
  2. Look at the cart icon

**Expected Results:**
  - Cart icon shows 1

#### 1.4 TC04: Sort products by price, low to high

**Preconditions:** Logged in as standard_user

**Steps:**
  1. Open the sort dropdown
  2. Choose Price (low to high)

**Expected Results:**
  - Prices are listed from lowest to highest

#### 1.5 TC05: Logout returns to the login page

**Preconditions:** Logged in as standard_user

**Steps:**
  1. Open the menu
  2. Click Logout

**Expected Results:**
  - Login page is shown
  - Login button is visible

