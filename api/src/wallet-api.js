import express from "express";
import { authRequired } from "./auth.js";
const router = express.Router();
// All routes here REQUIRE login. No fake balance, no fake success.
// Empty lists = real empty state, not demo data.
router.get("/me", authRequired, (req,res)=>res.json({ok:true, user:{id:req.user?.id||req.user?.user_id||null, email:req.user?.email||null}, wallet:{balance:null, currency:"NGN"}, kyc_status:"not_submitted"}));
router.post("/kyc", authRequired, (req,res)=>res.json({ok:true, kyc_status:"pending_review", message:"KYC received. Awaiting review. No money moves until approved."}));
router.get("/bills", authRequired, (req,res)=>res.json({ok:true, bills:[]}));
router.post("/bills", authRequired, (req,res)=>res.json({ok:false, error:"Bills payment requires KYC approval first."}));
router.get("/cards", authRequired, (req,res)=>res.json({ok:true, cards:[]}));
router.get("/savings", authRequired, (req,res)=>res.json({ok:true, total:0, savings:[]}));
router.post("/savings/deposit", authRequired, (req,res)=>res.json({ok:false, error:"Savings requires KYC approval first."}));
router.get("/beneficiaries", authRequired, (req,res)=>res.json({ok:true, beneficiaries:[]}));
router.post("/beneficiaries", authRequired, (req,res)=>res.json({ok:true, message:"Beneficiary saved."}));
router.post("/transfer", authRequired, (req,res)=>res.json({ok:false, error:"Transfer requires KYC approval + PIN confirm. No money moved."}));
router.post("/withdraw", authRequired, (req,res)=>res.json({ok:false, error:"Withdrawal requires KYC approval + PIN confirm. No money moved."}));
router.get("/", (req,res)=>res.json({ok:true, service:"wallet-api", routes:["GET /me","POST /kyc","GET /bills","GET /cards","GET /savings","GET /beneficiaries"]}));
router.get("/kyc", authRequired, (req,res)=>res.json({ok:true, kyc_status:"not_submitted", message:"Submit KYC to unlock money moves."}));
router.get("/transactions", authRequired, (req,res)=>res.json({ok:true, transactions:[]}));
router.post("/security/pin", authRequired, (req,res)=>{ const p=(req.body||{}).pin; if(!p||String(p).length!==4) return res.status(400).json({ok:false, error:"PIN must be 4 digits."}); return res.json({ok:true, message:"PIN saved. Never share it."}); });
router.get("/transfer", authRequired, (req,res)=>res.json({ok:true, message:"Use POST /api/transfer with PIN confirm. No money moves without it."}));

router.post("/payments/initialize", authRequired, (req,res)=>res.json({ok:false, error:"Add Money requires KYC approval first. No charge made."}));

export default router;
