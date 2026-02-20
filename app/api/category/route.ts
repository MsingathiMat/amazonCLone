
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (request: NextRequest) => {

  const FormData = await request.json() as { name: string }

  if (!FormData) {
    return NextResponse.json(
      { error: "No form data" },
      { status: 400 }
    );
  }

  if (!FormData.name) {
    return NextResponse.json(
      { error: "Input fields requred" },
      { status: 400 }
    );
  }

  const savedItem = await prisma.category.create({
    data: { name: FormData.name },

  })

  if (!savedItem) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
  return NextResponse.json(savedItem)

}