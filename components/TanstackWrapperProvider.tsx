"use client"
import {
  QueryClient,
  QueryClientProvider,

} from '@tanstack/react-query'
import { Provider } from 'jotai'
import { ReactNode } from 'react'

const queryClient = new QueryClient()

 function TanstackWrapperProvider({children}:{children:ReactNode}) {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider>
   { children}
   </Provider>
    </QueryClientProvider>
  )
}

export {TanstackWrapperProvider}