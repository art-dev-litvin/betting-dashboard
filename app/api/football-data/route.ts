import { NextResponse } from "next/server";
import { mockFootballData } from "@/public/mock/mockFootballData";

export async function GET() {
  // Simulate async fetch
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return NextResponse.json(mockFootballData);
}
