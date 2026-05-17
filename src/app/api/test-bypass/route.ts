import { NextResponse } from "next/server";
import { supabase } from "@/utils/supabase";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    if (!userId) {
      return NextResponse.json(
        { error: "Bad Request: Missing User ID" },
        { status: 400 }
      );
    }

    // 1. Fetch default Meta Ads course
    const { data: courses, error: courseErr } = await supabase
      .from("courses")
      .select("id")
      .eq("title", "Meta Ads Mastery")
      .limit(1);

    if (courseErr || !courses || courses.length === 0) {
      return NextResponse.json(
        { error: "Meta Ads course not found. Please seed the Supabase database." },
        { status: 500 }
      );
    }

    const courseId = courses[0].id;

    // 2. Insert mock enrollment directly
    const { error: enrollErr } = await supabase
      .from("enrollments")
      .insert({
        user_id: userId,
        course_id: courseId,
        razorpay_payment_id: `test_bypass_${Math.random().toString(36).substr(2, 9)}`,
        amount: 499,
      });

    if (enrollErr) {
      console.error("Direct enrollment bypass error:", enrollErr);
      return NextResponse.json(
        { error: "Failed to bypass enrollment: Database write error" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Direct sandbox enrollment completed successfully!",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Bypass handler server exception" },
      { status: 500 }
    );
  }
}
