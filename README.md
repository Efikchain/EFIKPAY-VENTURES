# EFIKPAY VENTURES

Real production-value mobile banking wallet + public website + core.
Not a demo. Not a toy. No fake balance. No fake success.

## What it is
EFIKPAY VENTURES is a real-funds wallet where people:
- Register, Verify, KYC, Add Money, Send, Withdraw
- Use NGN, USD, GBP, USDT BEP20
- Merchants create payment links and receive payments

EFIKPAY VENTURES is the product name at the top. It is not a bank.

## Live check
| Route | Must be |
| / | Website loads - 200 OK |
| /wallet/ | Wallet loads - 200 OK |
| /api/health | 200 OK - API is alive |
| /api/merchant | 200 OK - Merchant loaded |
| /api/merchant/me | 401 - login required, protected |

401 means route exists and asks for login. 404 means route does not exist.

## System law
1. No fake money - balance changes only after server confirms a real payment.
2. No money moves until KYC is approved.
3. Every money move needs review + confirm + PIN.
4. Failed payment = auto-refund to payer.
5. Never share PIN / OTP. Never show card number, BVN, or secrets.
6. No betting, no loan, no investment, no forex, no crypto-to-cash exchange promises.
7. Build everything first, test, then go live.

## Structure
website/ - Public website
wallet/ - Wallet app: Register, Login, KYC, Send, Withdraw, Merchant
api/src/ - Core API: server, wallet-api, merchant, payments
render.yaml - Render deploy
renamed.md - System panel: full structure + rules for developers + reviewers

## For developers who fork
1. Fork this repo.
2. Do NOT copy secrets. Create your own .env in Render - never commit .env.
3. Test / + /wallet/ + /api/health + /api/merchant = all 200.
4. Test protected routes = 401 without login.
5. Only then connect your own licensed payment provider and go live.

See renamed.md for the full system panel.

## For Flutterwave / reviewers
- Business: EFIKPAY VENTURES
- Product: Real wallet + website + merchant payment links
- Safety: KYC-gated money moves, PIN confirm, auto-refund, no demo balances
- This repo matches what renamed.md says.
