// app/api/daylog/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../db";

export async function GET(req: NextRequest) {
  const childId = req.nextUrl.searchParams.get("childId");
  const date = req.nextUrl.searchParams.get("date"); // yyyy-mm-dd

  if (!childId || !date) {
    return NextResponse.json(
      { error: "childId e date são obrigatórios" },
      { status: 400 },
    );
  }

  const log = await prisma.dayLog.findUnique({
    where: {
      childId_date: {
        childId,
        date: new Date(date),
      },
    },
  });

  return NextResponse.json(log ?? null);
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (!body.childId || !body.date) {
    return NextResponse.json(
      { error: "childId e date são obrigatórios" },
      { status: 400 },
    );
  }

  const log = await prisma.dayLog.upsert({
    where: {
      childId_date: {
        childId: body.childId,
        date: new Date(body.date),
      },
    },
    update: {
      absent: !!body.absent,

      cafe: body.cafe,
      sonecaMMin: body.sonecaMMin ?? null,
      almoco: body.almoco,
      cuidadosM: body.cuidadosM,
      descansoMin: body.descansoMin ?? null,

      mamadeira: body.mamadeira,
      cuidadosT1: body.cuidadosT1,
      jantar: body.jantar,
      sonecaTMin: body.sonecaTMin ?? null,
      cuidadosT2: body.cuidadosT2,
      lanchinho: body.lanchinho,

      cocoTotal: body.cocoTotal ?? 0,
      notes: body.notes ?? null,
    },
    create: {
      childId: body.childId,
      date: new Date(body.date),
      absent: !!body.absent,

      cafe: body.cafe,
      sonecaMMin: body.sonecaMMin ?? null,
      almoco: body.almoco,
      cuidadosM: body.cuidadosM,
      descansoMin: body.descansoMin ?? null,

      mamadeira: body.mamadeira,
      cuidadosT1: body.cuidadosT1,
      jantar: body.jantar,
      sonecaTMin: body.sonecaTMin ?? null,
      cuidadosT2: body.cuidadosT2,
      lanchinho: body.lanchinho,

      cocoTotal: body.cocoTotal ?? 0,
      notes: body.notes ?? null,
    },
  });

  return NextResponse.json(log);
}
