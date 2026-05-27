# MTB Shirt Cash On Delivery Funnel

This is a complete Next.js Cash On Delivery sales funnel for the Sailendrams MTB Shirt.

## Pages

- `/` - product landing page
- `/checkout` - Cash On Delivery checkout page
- `/thank-you` - order confirmation page
- `/api/order` - secure server-side order submission API

## Order Flow

1. A customer clicks a Purchase Now, Order Now, or Buy Now button.
2. The selected product name, quantity, price per piece, delivery fee, and total are passed to `/checkout`.
3. The customer enters name, phone, email, and exact location.
4. The checkout submits the order to `/api/order`.
5. The API validates the order, generates an order ID, saves the order to Google Sheets, sends the business email, sends the customer email, and returns success.
6. The customer is redirected to `/thank-you`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```env
NEXT_PUBLIC_SITE_URL=
BUSINESS_EMAIL=
EMAIL_FROM=
BRAND_NAME=

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=
ORDER_TEST_MODE=false
```

Recommended values for this project:

```env
BUSINESS_EMAIL=sman15singh@gmail.com
EMAIL_FROM=info@sailendrams.com.np
BRAND_NAME=Sailendrams
GOOGLE_SHEET_TAB_NAME=MTBshirt
```

## Google Spreadsheet Setup

1. Create a new Google Spreadsheet.
2. Create a tab named `MTBshirt`.
3. Add this header row in row 1:

```text
Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes
```

The app can also create the header row automatically if the tab exists and row 1 is empty.

4. Select the header row and turn on filters from `Data > Create a filter`.
5. For the `Order Status` column, add a dropdown with these options:

```text
New Order
Order Confirmed
Order Ongoing
Delivered
Cancelled
```

6. Get the Google Sheet ID from the spreadsheet URL:

```text
https://docs.google.com/spreadsheets/d/GOOGLE_SHEET_ID/edit
```

7. Create a Google Cloud service account and enable the Google Sheets API.
8. Copy the service account email into `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
9. Copy the private key into `GOOGLE_PRIVATE_KEY`. Keep the `\n` characters if your deployment provider stores it as one line.
10. Share the Google Sheet with the service account email and give it Editor permission.

## Gmail / SMTP Email Setup

This project uses Nodemailer SMTP.

For Gmail:

1. Enable 2-Step Verification on the Gmail account.
2. Create an App Password.
3. Use these SMTP values:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-gmail-address@gmail.com
SMTP_PASS=your-gmail-app-password
```

Use `EMAIL_FROM` as the sender/reply-to email customers should see.

## Local Testing

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

To test the checkout UI before adding Google and SMTP credentials, set:

```env
ORDER_TEST_MODE=true
```

This lets the form complete and redirect without sending emails or writing to Google Sheets. For production, keep:

```env
ORDER_TEST_MODE=false
```

## Testing Real Order Submission

1. Add all Google Sheets and SMTP environment variables.
2. Set `ORDER_TEST_MODE=false`.
3. Place a test order from the checkout page.
4. Confirm the order row appears in Google Sheets.
5. Confirm the business notification email arrives.
6. Confirm the customer confirmation email arrives.
7. Confirm the customer redirects to the thank-you page.

## Vercel Deployment

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add all environment variables in Vercel Project Settings.
4. Make sure `ORDER_TEST_MODE=false` in production.
5. Deploy.
6. Place a real test order after deployment.

## Editing Product Content

Update product details in:

```text
data/product.ts
```

Update product images in:

```text
public/products
```
