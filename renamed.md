# EFIKPAY VENTURES — RENAMED.MD — THE CORE LAW

## Name
EFIKPAY VENTURES only. No other name at the top.

## What EfikPay Is
A real mobile banking wallet + merchant payment app.
Website is public. Wallet is private after login.

## What EfikPay Is NOT
- Not a bank. We use licensed processors / banks for real money movement.
- Not betting. Not loan. Not investment. Not forex. Not crypto-to-cash exchange.
- No fake balance. No fake success. No demo credit.

## The Wallet Flow — Always In This Order
1. Register with email + phone
2. Verify email / phone
3. Complete KYC — name exactly as on ID
4. Wallet opens — locked until KYC = approved
5. Add Money -> Send -> Withdraw

## Currencies — Separate Wallets, Never Mixed
- NGN — Naira — send to EfikPay ID / phone / bank, withdraw to verified bank
- USD — Dollar — send to EfikPay user / bank, withdraw to verified bank
- GBP — Pounds — send to EfikPay user / bank, withdraw to verified bank
- USDT BEP20 — send to 0x... (42 chars) BEP20 address only, withdraw to own BEP20 address
    - USDT transfer is final on-chain. Show fee + address + amount before Confirm.

## Safety Rules — Unbreakable
1. No money moves until KYC approved.
2. Every money move: Amount + Currency + To + Fee -> Review -> Confirm with PIN.
3. Balance changes ONLY after server confirms. Never by timer, never locally.
4. Failed payment = auto-refund to payer, with reference.
5. Never share PIN / OTP. Never store PIN in plain text.
6. Never show card number, BVN, or secrets on screen.
7. Every movement has: reference, date, amount, currency, status.

## Website Must Show (Public)
What EfikPay is, How it works, For Users, For Merchants, Fees, Refund Policy,
Contact, Terms, Privacy. No login wall. No fake testimonials.

## Wallet Must Have (Private, All Working)
Home, Add Money, Transfer, Pay Me, Withdraw, Activity, Statements,
Savings, Beneficiaries, My Card, Security & PIN, Support, Me.
Every button calls the server. If server does not answer, button says
"Did NOT go through" — never fakes success.

## Build Order
1. Core law (this file) — DONE
2. Website — public
3. Wallet — private
4. Core currencies + safety
5. Send / Withdraw for NGN, USD, GBP, USDT
6. Merchant
7. Test in sandbox, then live. Never live before sandbox passes.
