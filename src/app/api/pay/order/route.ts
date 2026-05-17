import { NextResponse } from "next/server";
import Razorpay from "razorpay";

// Initialize Razorpay client on the server
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "placeholder_id",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
});

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized: User ID is required" },
        { status: 401 }
      );
    }

    const options = {
      amount: 49900, // ₹499 in paise
      currency: "INR",
      receipt: `receipt_meta_ads_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err: any) {
    console.error("Razorpay order generation error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to create Razorpay order" },
      { status: 500 }
    );
  }
}
