import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export const DELETE = async(request:NextRequest,{params}:{params:Promise<{id:string}>})=>{

    const ProductId = (await params).id

    const modelTodelete = (await request.json()).deleteFrom as "product"
 

  
    if(!ProductId || !modelTodelete){
return NextResponse.json({error:"input required"}, {status:400})
    }

    const dbItem =await prisma[modelTodelete].delete({
        where:{
            id:parseInt(ProductId)
        },
      
    })
    
return NextResponse.json(dbItem)
}