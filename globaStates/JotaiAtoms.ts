import { ProductResponse } from '@/app/admin/productList/columns'
import { atom } from 'jotai'

export const cartItemsAtom = atom<ProductResponse[]>([])

export const debounceValueAtom = atom("")
export const categoryIdAtom = atom("")
export const numberOfCartItems = atom((get) => {
  const totalNumber = get(cartItemsAtom)
  return totalNumber.length
})