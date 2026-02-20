import ShopTopHeader from '@/components/ShopTopHeader'
import React, { ReactNode } from 'react'

function layout({children}:{children:ReactNode}) {
  return (
    <div>
<ShopTopHeader/>
        {children}
    </div>
  )
}

export default layout