import { NextResponse } from "next/server";
import { buildSearchDocuments } from "@/lib/search/documents";

export async function GET() {
  return NextResponse.json({
    documents: buildSearchDocuments(),
  });
}
