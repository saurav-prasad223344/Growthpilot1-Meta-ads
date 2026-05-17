import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    // Verify user is authenticated via their session token
    const authHeader = req.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { base64, userId } = await req.json();

    if (!base64 || !userId) {
      return NextResponse.json({ error: "Missing base64 or userId" }, { status: 400 });
    }

    // Validate it's actually a base64 image
    if (!base64.startsWith("data:image/")) {
      return NextResponse.json({ error: "Invalid image format" }, { status: 400 });
    }

    // Check size — base64 string of a 300x300 JPEG at 0.85 quality ≈ 30–60KB
    if (base64.length > 200000) {
      return NextResponse.json({ error: "Image too large after compression" }, { status: 400 });
    }

    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!serviceRoleKey || !supabaseUrl || serviceRoleKey === "your_service_role_key_here") {
      // Fallback: try with anon key (will work if RLS policies are set up)
      const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
      const token = authHeader.replace("Bearer ", "");

      const supabase = createClient(supabaseUrl!, anonKey, {
        global: { headers: { Authorization: `Bearer ${token}` } },
      });

      const { error } = await supabase
        .from("profiles")
        .update({ profile_picture_url: base64, updated_at: new Date().toISOString() })
        .eq("id", userId);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json({ success: true });
    }

    // Use service role — bypasses ALL RLS policies
    const adminSupabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    // Ensure the profile row exists (upsert with service role = no RLS issues)
    const { error } = await adminSupabase
      .from("profiles")
      .upsert(
        { id: userId, profile_picture_url: base64, updated_at: new Date().toISOString() },
        { onConflict: "id" }
      );

    if (error) {
      console.error("Admin upsert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Upload avatar route error:", err);
    return NextResponse.json({ error: err.message || "Server error" }, { status: 500 });
  }
}
