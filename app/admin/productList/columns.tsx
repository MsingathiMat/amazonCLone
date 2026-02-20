"use client"

import CategoryUpdatorComponent from "@/components/CategoryUpdatorComponent"
import RowDeleteButton from "@/components/RowDeleteButton"
import { Product } from "@/generated/prisma/browser"
import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"
import { Delete, Trash } from "lucide-react"
import Image from "next/image"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

 export type ProductResponse = Product &{category:{name:string}}

export const columns: ColumnDef<ProductResponse>[] = [
  {
    accessorKey: "id",
    header: "Id",
  },
  {
    accessorKey: "imageUrl",
    header: "Images",
    cell:(item)=>{

        const imageUrl = `/uploads/images/${item.row.original.imageUrl}`

        return <div>{imageUrl&&<Image src={imageUrl} alt="" width={40} height={30}/>} </div>
    }
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "description",
    header: "Description",
  },


 {
    accessorKey: "category",
    header: "Category",
    cell:(row)=>{
     const category = row.row.original.category
const productId = row.row.original.id
     return <CategoryUpdatorComponent DefaultValue={category?.name }  ProductId={productId}/>
    }
  },

   {
    accessorKey: "price",
    header: "Price",
  },
  {
    accessorKey: "stock",
    header: "Stock",
  },
 
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell:(item)=>{
const dbDime = item.row.original.updatedAt

const FormatedDate = dbDime?format(dbDime,"dd/MMMM/yyyy"):"No date"

return <p>{FormatedDate}</p>
    }
  },
   {
    accessorKey: "bn",
    header: "Action",
    cell:(row)=>{
    
const productId = row.row.original.id
 
return <RowDeleteButton RowId={productId} deleteFrom="product"/>
  }
  }
]