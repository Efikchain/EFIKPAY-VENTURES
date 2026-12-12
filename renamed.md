# EFIKPAY VENTURES — System Panel

> Real production-value mobile banking wallet + public website + core.
> Not a demo. Not a toy. No fake balance. No fake success.

## What we build
EFIKPAY VENTURES is a real-funds wallet where people:
- Register → Verify → KYC → Add Money → Send → Withdraw
- Use NGN, USD, GBP, USDT BEP20
- Merchants create payment links and receive payments

EFIKPAY VENTURES is the product name at the top. It is not a bank.

## Network structure — for developers who fork
efikpay-revenue / EFIKPAY-VENTURES
├── website/            Public website — what EFIKPAY VENTURES is, how to join
├── wallet/             Wallet app — Register, Login, KYC, Send, Withdraw, Merchant
├── api/src/            Core API — auth, wallet, merchant, payments
│   ├── server.js       Main server — serves website, wallet, /api
│   ├── wallet-api.js   Wallet routes — /api/me, /api/kyc, /api/bills, /api/cards,
│   │                   /api/savings, /api/beneficiaries, /api/transactions
│   └── merchant.js     Merchant routes — /api/merchant/profile, /api/merchant/me,
│                       /api/merchant/payment-links
├── render.yaml         Render deploy — website + wallet + API in one service
└── renamed.md          This file — system law + structure

## System law — this never changes
1. **No fake money.** Balance changes only after server confirms a real payment.
2. **No money moves until KYC is approved.** Register → KYC → then Add Money / Send / Withdraw.
3. **Every money move needs review + confirm + PIN.** No silent transfers.
4. **Failed payment = auto-refund to payer.** No lost money, no fake success alert.
5. **Never share PIN / OTP.** Never show card number, BVN, or secrets in the app or in this file.
6. **EFIKPAY VENTURES only at top.** No betting, no loan, no investment, no forex, no crypto-to-cash exchange promises.
7. **Build everything first, test in sandbox, then go live.** No live money until tests pass.

## Wallet flow

Register (email + password)
  → Log in (token saved, never share it)
    → KYC submit (pending_review)
      → KYC approved
        → Add Money / Send / Withdraw / Merchant payment links

## Public routes — what a reviewer can check
| Route | What it proves |
|---|---|
| `/` | Website loads |
| `/wallet/` | Wallet loads |
| `/api/health` | `200 OK` — API is alive |
| `/api/merchant` | `200 OK` — Merchant router loaded |
| `/api/merchant/me` | `401` — login required, protected |
| `/api/me`, `/api/kyc`, `/api/bills`, `/api/cards`, `/api/savings`, `/api/beneficiaries`, `/api/transactions` | `401` when not logged in — routes exist + protected |

`401` = route exists and asks for login. `404` = route does not exist. We want `401` on protected routes, never `404`.

## For developers who fork
1. Fork this repo.
2. Do NOT copy secrets. Create your own `.env` in Render — never commit `.env`.
3. Run the self-locating checks in the repo — they find the true root by themselves.
4. Test: `/` + `/wallet/` + `/api/health` + `/api/merchant` must all be `200`.
5. Test: protected routes must be `401` without login.
6. Only then connect your own licensed payment provider and go live.

## For Flutterwave / reviewers
- Business: **EFIKPAY VENTURES**
- Product: Real production-value wallet + website + merchant payment links
- Website: public site at `/`
- Wallet: real app at `/wallet/` — Register → KYC → Send / Withdraw
- Merchant: real merchant routes at `/api/merchant`
- Safety: KYC-gated money moves, PIN confirm, auto-refund on failed payment, no demo balances
- This file is the system panel. The code in this repo matches what this file says.
