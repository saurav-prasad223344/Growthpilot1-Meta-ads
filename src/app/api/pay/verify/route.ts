import { NextResponse } from "next/server";
import crypto from "crypto";
import { supabase } from "@/utils/supabase";

export async function POST(req: Request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      userId,
    } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !userId) {
      return NextResponse.json(
        { error: "Bad Request: Missing payment parameters" },
        { status: 400 }
      );
    }

    // 1. Verify Razorpay signature server-side
    const text = razorpay_order_id + "|" + razorpay_payment_id;
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
      .update(text)
      .digest("hex");

    const isValidSignature = generated_signature === razorpay_signature;

    if (!isValidSignature) {
      return NextResponse.json(
        { error: "Payment verification failed: Invalid signature" },
        { status: 400 }
      );
    }

    // 2. Fetch default Meta Ads course
    const { data: courses, error: courseErr } = await supabase
      .from("courses")
      .select("id")
      .eq("title", "Meta Ads Mastery")
      .limit(1);

    if (courseErr || !courses || courses.length === 0) {
      console.error("Course fetch error:", courseErr);
      return NextResponse.json(
        { error: "Database setup error: Meta Ads Mastery course not seeded" },
        { status: 500 }
      );
    }

    const courseId = courses[0].id;

    // 3. Register enrollment in Supabase database
    const { error: enrollErr } = await supabase
      .from("enrollments")
      .insert({
        user_id: userId,
        course_id: courseId,
        razorpay_payment_id: razorpay_payment_id,
        amount: 499,
      });

    if (enrollErr) {
      console.error("Enrollment register error:", enrollErr);
      return NextResponse.json(
        { error: "Failed to record enrollment details in database" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment successfully verified, enrollment registered!",
    });
  } catch (err: any) {
    console.error("Verification endpoint exception:", err);
    return NextResponse.json(
      { error: err.message || "Server error during verification" },
      { status: 500 }
    );
  }
}
