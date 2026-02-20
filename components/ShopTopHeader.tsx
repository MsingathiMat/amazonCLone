"use client"
import ToggleLoading from '@/components/ToggleLoading'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Category } from '@/generated/prisma/client'
import { categoryIdAtom, debounceValueAtom, numberOfCartItems } from '@/globaStates/JotaiAtoms'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useAtom } from 'jotai'
import { Search, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { ReactNode, useEffect, useState } from 'react'

function ShopTopHeader() {

      const FORM_QUERY = useQuery<Category[]>({
      queryFn: async () => {
  
        return (await axios.get("/api/categories")).data
      },
      queryKey: ["categoryList"]
    })



    
 const  [totalNumberOfCartItems,_]= useAtom(numberOfCartItems)
  const  [__,setDebounceValue]= useAtom(debounceValueAtom)
  const  [categoryId, setCategoryId]= useAtom(categoryIdAtom)
 
  const [searchTerm, setSearchTerm] = useState("")
 

  



useEffect(()=>{

 const handler= setTimeout(()=>{
 setDebounceValue(searchTerm)

  },700)

return ()=>clearTimeout(handler)

 
},[searchTerm])

  return (

<div className=' CENTER  px-16 justify-between! bg-white w-full h-20  border-b'>

  <Image className='' alt='lgo' width={120} height={50} src={"/assets/logo_long.svg"}/> 

 <div className=' relative CENTER'>
 <div className= ' right-1 absolute CENTER bg-orange-300 h-[30px] w-[32px] rounded-md '> 
    <Search size={18} color='white'/>
 </div>
  <Input value={searchTerm}  onChange={(e)=>{
setSearchTerm(e.target.value)
  }} className='w-90 pr-10'/>
  </div> 


   <ToggleLoading className=' w-fit!' size='sm' isLoading={FORM_QUERY.isPending}>
         <Select value={categoryId}  onValueChange={(value)=>{

          setCategoryId(value)

                }}>
                  <SelectTrigger className="w-60">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>



                    {

                      FORM_QUERY.data?.map((category) =>

                        <SelectGroup key={category.id}>
                          <SelectItem value={category.id.toString()}>{category.name}</SelectItem>
                        </SelectGroup>
                      )
                    }





                  </SelectContent>
                </Select>
            </ToggleLoading>
 
<Button onClick={
  ()=>{
    setCategoryId("")
    setSearchTerm("")
  }
}>Reset</Button>

<div className=' relative '>

{
  totalNumberOfCartItems==0?null:<p className=' absolute -top-3 -left-3 bg-red-600 text-white rounded-full size-5 text-[12px] CENTER'>  {totalNumberOfCartItems}</p>
}

<Link href={"/shop/cart"}>
<ShoppingCart/>
</Link>

</div>
</div>
      
    
  )
}

export default ShopTopHeader