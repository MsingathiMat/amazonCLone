"use client"
import PageContainer from '@/components/PageContainer'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { DataTable } from './dataTable'
import { columns, ProductResponse } from './columns'
import { Product } from '@/generated/prisma/browser'
import ToggleLoading from '@/components/ToggleLoading'


function Page() {

  const TABLE_QUERY = useQuery<ProductResponse[]>({
    queryFn:async()=>{

      return (await axios.get("/api/products")).data
    },
    queryKey:["productList"]
  })

 
  return (
  <PageContainer Title='Product List'>

 <ToggleLoading size="md" isLoading={TABLE_QUERY.isPending}>

<div className="container mx-auto py-10">
    {TABLE_QUERY.data&& <DataTable columns={columns} data={TABLE_QUERY.data} />} 
    </div>
 </ToggleLoading>
 
  </PageContainer>
  )
}

export default Page