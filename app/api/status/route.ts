import { NextResponse } from "next/server";
import { isMockMode, isSupabaseConfigured } from "@/lib/demo";

/** Returns the current app mode so the UI can show a demo badge. */
export function GET() {
  return NextResponse.json({
    demo: isMockMode(),
    supabase: isSupabaseConfigured(),
  });
}
