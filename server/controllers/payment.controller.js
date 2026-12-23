const crypto = require("crypto");
const mongoose = require("mongoose");
const Razorpay = require("razorpay");
const Payment = require("../models/payment.model");
const User = require("../models/user.model");

// amounts are in paise (10000 = ₹100)
const PLANS = {
  starter: { amount: 10000, credits: 50 },
  student: { amount: 25000, credits: 150 },
  pro: { amount: 50000, credits: 350 },
};

function getRazorpay() {
  const { RAZORPAY_KEY_ID: key_id, RAZORPAY_KEY_SECRET: key_secret } = process.env;

  if (!key_id || !key_secret) {
    throw new Error("Razorpay credentials are not configured");
  }

  return new Razorpay({ key_id, key_secret });
}

function isValidSignature(orderId, paymentId, signature) {
  const expected = Buffer.from(
    crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest("hex")
  );
  const received = Buffer.from(signature);

  // timingSafeEqual throws if the lengths differ, so check that first
  return received.length === expected.length && crypto.timingSafeEqual(received, expected);
}

// Marks the order as paid and adds the credits in one transaction,
// so the same payment can't be credited twice.
async function addCredits(userId, orderId, paymentId) {
  const session = await mongoose.startSession();
  let credits;

  try {
    await session.withTransaction(async () => {
      const order = await Payment.findOneAndUpdate(
        { orderId, userId, status: "created" },
        { $set: { status: "paid", paymentId } },
        { new: true, session }
      );

      let user;
      if (order) {
        user = await User.findByIdAndUpdate(
          userId,
          { $inc: { credits: order.credits } },
          { new: true, session }
        );
        if (!user) throw new Error("Payment user was not found");
      } else {
        // another request may have got here first
        const paid = await Payment.findOne({ orderId, userId }).session(session);
        if (paid?.status !== "paid" || paid.paymentId !== paymentId) {
          throw new Error("Payment order has already been processed");
        }
        user = await User.findById(userId).session(session);
      }

      credits = user?.credits;
    });
  } finally {
    await session.endSession();
  }

  return credits;
}

async function createOrder(req, res) {
  const planId = req.body?.planId;

  if (!Object.hasOwn(PLANS, planId)) {
    return res.status(400).json({ message: "Invalid payment plan" });
  }

  const plan = PLANS[planId];

  try {
    const order = await getRazorpay().orders.create({
      amount: plan.amount,
      currency: "INR",
      receipt: `notely_${Date.now()}`,
      notes: { userId: req.userId.toString(), planId },
    });

    await Payment.create({
      orderId: order.id,
      userId: req.userId,
      amount: order.amount,
      currency: order.currency,
      credits: plan.credits,
    });

    return res.status(201).json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    console.error("Razorpay order creation failed:", err.message);
    return res.status(500).json({ message: "Unable to create payment order" });
  }
}

async function verifyPayment(req, res) {
  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body ?? {};

  const fields = [orderId, paymentId, signature];
  if (!fields.every((field) => typeof field === "string" && field)) {
    return res.status(400).json({ message: "Payment verification fields are required" });
  }

  try {
    const order = await Payment.findOne({ orderId, userId: req.userId });

    if (!order) {
      return res.status(400).json({ message: "Payment order was not found" });
    }

    if (!isValidSignature(orderId, paymentId, signature)) {
      return res.status(400).json({ message: "Payment signature is invalid" });
    }

    // already credited, just send back the current balance
    if (order.status === "paid") {
      if (order.paymentId !== paymentId) {
        return res.status(400).json({ message: "Payment order was already used" });
      }

      const user = await User.findById(req.userId).select("credits");
      return res.status(200).json({ verified: true, credits: user?.credits });
    }

    // confirm with Razorpay that the money was actually captured
    const payment = await getRazorpay().payments.fetch(paymentId);

    if (
      payment.order_id !== orderId ||
      payment.amount !== order.amount ||
      payment.currency !== order.currency ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({ message: "Payment has not been captured" });
    }

    const credits = await addCredits(req.userId, orderId, paymentId);
    return res.status(200).json({ verified: true, credits });
  } catch (err) {
    console.error("Razorpay payment verification failed:", err.message);
    return res.status(500).json({ message: "Unable to verify payment" });
  }
}

module.exports = { createOrder, verifyPayment };