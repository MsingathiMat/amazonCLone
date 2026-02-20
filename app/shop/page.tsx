"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import ToggleLoading from '@/components/ToggleLoading'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Category } from '@/generated/prisma/client'
import axios from 'axios'
import PageContainer from '@/components/PageContainer'
import { ProductCard } from '@/components/ProductCard'

import { useEffect, useState } from 'react'
import { useAtom } from 'jotai'
import { cartItemsAtom, categoryIdAtom, debounceValueAtom, numberOfCartItems } from '@/globaStates/JotaiAtoms'
import { ProductResponse } from '../admin/productList/columns'


function Page() {


 const [cartItems, setCartItems] = useAtom(cartItemsAtom)
const  [debounceValue,_]= useAtom(debounceValueAtom)
  const  [categoryId, setCategoryId]= useAtom(categoryIdAtom)
 

  const PAGE_QUERY = useQuery<ProductResponse[]>({
    queryFn:async()=>{

      return (await axios.get(`/api/products?searchTerm=${debounceValue}&categoryId=${categoryId}`)).data
    },
    queryKey:["productList",debounceValue,categoryId],
    
    placeholderData:keepPreviousData
  })

 
  
  return (
  <div className=' CENTER  bg-white flex-col!  w-full h-screen' >

   


<div className=' flex-1 w-full '>
<PageContainer  small Title='Products '>


{

  <ToggleLoading isLoading={PAGE_QUERY.isPending}>
<div className=' w-full CENTER gap-3 '>
{
  PAGE_QUERY?.data?.map((product)=><ProductCard 
  key={product.id} 
  action={()=>{

    setCartItems([...cartItems,product])
  }}
  price={product.price}
  Title={product.name}
  Description={product.description??""}
  imageSrc={product.imageUrl??""}
  />)
}

</div>

  </ToggleLoading>
}

</PageContainer>
</div>

  </div>
  
  )
}

export default Page