import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export const PATCH = async(request:NextRequest,{params}:{params:Promise<{id:string}>})=>{

    const ProductId = (await params).id

    const catData = await request.json() as {categoryId:string}

    
    if(!ProductId || !catData){
return NextResponse.json({error:"input required"}, {status:400})
    }

    const dbItem =await prisma.product.update({
        where:{
            id:parseInt(ProductId)
        },
        data:{
            categoryId:parseInt(catData.categoryId)
        }
    })
    
return NextResponse.json(dbItem)
}