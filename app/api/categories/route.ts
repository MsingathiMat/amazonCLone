import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"


export const GET = async () => {

    try {

        const dbItems = await prisma.category.findMany()

        return NextResponse.json(
            dbItems,
            { status: 200 }
        );
    } catch (error) {

        return NextResponse.json(
            { error: error },
            { status: 500 }
        );


    }

  

}