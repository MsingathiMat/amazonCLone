import React, { ReactNode } from 'react'

function PageContainer({children, Title,small}:{children:ReactNode,Title?:string,small?:true}) {
  return (
    <div className=' p-12  w-full h-full' >

{

   small?( Title&&<div className=' text-gray-700   mb-12'>{Title}</div>):( Title&&<div className=' TEXT_SECONDARY text-3xl font-bold mb-12'>{Title}</div>)
}



{children}
</div>
  )
}

export default PageContainer