
import React, { ReactNode } from 'react'
import { Spinner } from './ui/spinner'
import { cn } from '@/lib/utils'

function ToggleLoading({children, isLoading, className, size="md"}:{children:ReactNode,isLoading:boolean,className?:string,size?:"sm"|"md"|"lg"}) {
 
 
  return (
   <div className={cn(" CENTER w-full rative ",className)}>
  {isLoading?<Spinner  className={cn("text-[#F4A023] ",size?size=="sm"?"size-5":size=="md"?"size-8":size=="lg"?"size-12":"":"")}/>:children}
 
    </div>
  )
}

export default ToggleLoading