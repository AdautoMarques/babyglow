// app/api/child/route.ts
import { NextResponse } from "next/server";
import { prisma } from "../../db";

export async function GET() {
  const name = "Catharina";

  let child = await prisma.child.findFirst({ where: { name } });

  if (!child) {
    child = await prisma.child.create({ data: { name } });
  }

  return NextResponse.json(child);
}
