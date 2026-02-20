
import { prisma } from "@/lib/prisma";
import { formatDate } from "date-fns";
import { mkdir, writeFile, } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import { join } from "path";




export const POST  = async(request:NextRequest)=>{

    const FormData = await request.formData()

if (!FormData){
  return NextResponse.json(
        { error: "No form data" },
        { status: 400 }
      ); 
}
   
const file = FormData.get("imageFile") as File
const name = FormData.get("name") as string
const description = FormData.get("description") as string
const price = FormData.get("price") as string
const stock = FormData.get("stock") as string


const categoryId = FormData.get("categoryId") as string


if (!name ||!file ||!description ||!price||! stock ||!categoryId){
  return NextResponse.json(
        { error: "Product input fields requred" },
        { status: 400 }
      ); 
}


  

   
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "File must be an image" },
        { status: 400 }
      );
    }

  
    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = `${Date.now()}-${file.name}`;
    const uploadDir = join(process.cwd(), "public", "uploads", "images");
    const path = join(uploadDir, filename);
    
    // Ensure directory exists
    await mkdir(uploadDir,{recursive:true});
    await writeFile(path, buffer);

  
  const savedItem = await prisma.product.create({
    data:{name,description,
      price:parseFloat(price),
      stock:parseFloat(stock), 
      categoryId:parseInt(categoryId),
      imageUrl:`${filename}`}
  })
 
 if (!savedItem) {
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
    return NextResponse.json(savedItem)

}