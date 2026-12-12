import express from "express";
import { authRequired } from "./auth.js";
import { pool } from "./db.js";
const router = express.Router();
router.post("/profile", authRequired, async (req, res) => {
  try {
    const { business_name } = req.body || {};
    if (!business_name) return res.status(400).json({ error: "business_name is required" });
    const r = await pool.query(
      `INSERT INTO merchants (user_id, business_name, status) VALUES ($1,$2,'pending')
       ON CONFLICT (user_id) DO UPDATE SET business_name = EXCLUDED.business_name
       RETURNING id, user_id, business_name, status, created_at`,
      [req.user.sub, business_name]
    );
    return res.json({ merchant: r.rows[0] });
  } catch (e) { console.error(e.message); return res.status(500).json({ error: "Could not save merchant profile" }); }
});
router.get("/me", authRequired, async (req, res) => {
  try {
    const r = await pool.query(`SELECT id, user_id, business_name, status, created_at FROM merchants WHERE user_id=$1 LIMIT 1`, [req.user.sub]);
    if (!r.rows.length) return res.status(404).json({ error: "Merchant profile not found" });
    return res.json({ merchant: r.rows[0] });
  } catch (e) { console.error(e.message); return res.status(500).json({ error: "Could not load merchant profile" }); }
});
router.post("/payment-links", authRequired, async (req, res) => {
  try {
    const { amount, currency, description, customer_email } = req.body || {};
    const v = Number(amount);
    if (!v || v <= 0) return res.status(400).json({ error: "Valid amount is required" });
    const m = await pool.query(`SELECT id FROM merchants WHERE user_id=$1 LIMIT 1`, [req.user.sub]);
    if (!m.rows.length) return res.status(400).json({ error: "Create merchant profile first" });
    const ref = `EFIKPAY-MER-${Date.now()}-${Math.floor(Math.random()*9000)+1000}`;
    const r = await pool.query(
      `INSERT INTO merchant_payment_links (merchant_id, user_id, reference, amount, currency, description, customer_email, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,'pending')
       RETURNING id, reference, amount, currency, description, customer_email, status, created_at`,
      [m.rows[0].id, req.user.sub, ref, v, (currency||"NGN").toUpperCase(), description||null, customer_email||null]
    );
    return res.status(201).json({ payment_link: r.rows[0] });
  } catch (e) { console.error(e.message); return res.status(500).json({ error: "Could not create payment link" }); }
});
router.get("/payment-links", authRequired, async (req, res) => {
  try {
    const r = await pool.query(`SELECT id, reference, amount, currency, description, customer_email, status, created_at FROM merchant_payment_links WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50`, [req.user.sub]);
    return res.json({ payment_links: r.rows });
  } catch (e) { console.error(e.message); return res.status(500).json({ error: "Could not load payment links" }); }
});

// Public test — proves merchant router is loaded, no login needed
router.get("/", (req,res)=>res.json({ok:true, service:"merchant", routes:["POST /profile","GET /me","POST /payment-links","GET /payment-links"] }));

export default router;
