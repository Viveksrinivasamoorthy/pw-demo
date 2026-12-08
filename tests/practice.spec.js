// Tests for https://testautomationpractice.blogspot.com/
// Every locator and expected value below was checked in the live page first.
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
});

test('Data Entry Form can be filled in', async ({ page }) => {
  const name = page.getByRole('textbox', { name: 'Enter Name' });
  const email = page.getByRole('textbox', { name: 'Enter EMail' });
  const phone = page.getByRole('textbox', { name: 'Enter Phone' });
  const address = page.getByRole('textbox', { name: 'Address:' });
  // exact: true, because "Female" also contains "male"
  const male = page.getByRole('radio', { name: 'Male', exact: true });
  const monday = page.getByRole('checkbox', { name: 'Monday' });
  const country = page.getByLabel('Country:');

  await name.fill('John Doe');
  await email.fill('john.doe@example.com');
  await phone.fill('5551234567');
  await address.fill('123 Main Street');
  await male.check();
  await monday.check();
  await country.selectOption('India');

  await expect(name).toHaveValue('John Doe');
  await expect(email).toHaveValue('john.doe@example.com');
  await expect(phone).toHaveValue('5551234567');
  await expect(address).toHaveValue('123 Main Street');
  await expect(male).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Female' })).not.toBeChecked();
  await expect(monday).toBeChecked();
  await expect(country.getByRole('option', { name: 'India', selected: true })).toHaveCount(1);
});

test('Country dropdown lists all its options', async ({ page }) => {
  await expect(page.getByLabel('Country:').getByRole('option')).toHaveText([
    'United States',
    'Canada',
    'United Kingdom',
    'Germany',
    'France',
    'Australia',
    'Japan',
    'China',
    'Brazil',
    'India',
  ]);
});

test('Static Web Table has the expected columns and rows', async ({ page }) => {
  const table = page.getByRole('table').filter({
    has: page.getByRole('columnheader', { name: 'BookName' }),
  });

  await expect(table.getByRole('columnheader')).toHaveText(['BookName', 'Author', 'Subject', 'Price']);

  const expectedRows = [
    ['Learn Selenium', 'Amit', 'Selenium', '300'],
    ['Learn Java', 'Mukesh', 'Java', '500'],
    ['Learn JS', 'Animesh', 'Javascript', '300'],
    ['Master In Selenium', 'Mukesh', 'Selenium', '3000'],
    ['Master In Java', 'Amod', 'JAVA', '2000'],
    ['Master In JS', 'Amit', 'Javascript', '1000'],
  ];

  // 1 header row + 6 data rows
  const rows = table.getByRole('row');
  await expect(rows).toHaveCount(expectedRows.length + 1);

  for (const [i, cells] of expectedRows.entries()) {
    await expect(rows.nth(i + 1).getByRole('cell')).toHaveText(cells);
  }
});

test('Simple Alert opens and can be accepted', async ({ page }) => {
  const dialogSeen = new Promise((resolve) => {
    page.once('dialog', async (dialog) => {
      resolve({ type: dialog.type(), message: dialog.message() });
      await dialog.accept();
    });
  });

  await page.getByRole('button', { name: 'Simple Alert' }).click();

  const dialog = await dialogSeen;
  expect(dialog.type).toBe('alert');
  expect(dialog.message).toBe('I am an alert box!');
});

test('Mouse hover on "Point Me" shows Mobiles and Laptops', async ({ page }) => {
  const mobiles = page.getByRole('link', { name: 'Mobiles', exact: true });
  const laptops = page.getByRole('link', { name: 'Laptops', exact: true });

  await expect(mobiles).toBeHidden();
  await expect(laptops).toBeHidden();

  await page.getByRole('button', { name: 'Point Me' }).hover();

  await expect(mobiles).toBeVisible();
  await expect(laptops).toBeVisible();
});
