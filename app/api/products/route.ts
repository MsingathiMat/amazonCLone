import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"


export const GET = async (request:NextRequest) => {

    const AppParams = request.nextUrl.searchParams


    const searchTerm = AppParams.get("searchTerm") as string
    const categoryId = AppParams.get("categoryId") as string


  
    try {

    

  const dbItems = await prisma.product.findMany({
    where:{
        AND:{
            name:searchTerm?{contains:searchTerm}:{}, categoryId:categoryId?parseInt(categoryId):undefined
        }
    },include:{
        category:true
    }
  })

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