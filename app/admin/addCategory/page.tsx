"use client"
import PageContainer from '@/components/PageContainer';
import ToggleLoading from '@/components/ToggleLoading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
import { Toaster } from '@/components/ui/sonner';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import z from 'zod';

// 1.  FORM_SCHEMA
const FORM_SCHEMA = z.object({
  name: z.string().min(4, "Minimum of 4 character - name"),

})


// 2.  FORM_TYPE

type FORM_TYPE = z.infer<typeof FORM_SCHEMA>

const SUCCESS_MESSAGE = "Category Added"
const ERROR_MESSAGE = "Category Failed"
const FORM_NAME = "Product"
function Page() {

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FORM_TYPE>({
    defaultValues: {
      name: "",
    },
    resolver: zodResolver(FORM_SCHEMA)
  });


  // FORM_MUTATION 

  const FORM_MUTATION = useMutation({
    mutationFn: async (data: FORM_TYPE) => {

      return await axios.post("/api/category", data)
    },
    mutationKey: ["addCategory"],
    onSuccess: () => {

      toast(SUCCESS_MESSAGE)
      reset()
    },
    onError: () => {

      toast(ERROR_MESSAGE)
    }
  })

  const FORM_SUBMIT = (data: FORM_TYPE) => {


    FORM_MUTATION.mutate(data)
  }
  return (

    <PageContainer Title={`Add ${FORM_NAME}`}>

      <form onSubmit={handleSubmit(FORM_SUBMIT)} className='  relative CENTER flex-col! items-start! gap-4   w-60' >

        <div className=' CENTER gap-10 FULL'>
          <div className=' COL_WRAPPER FULL  '>

            <label className=' ml-3 text-gray-700 '>{`${FORM_NAME} Name`}</label>
            <Input disabled={FORM_MUTATION.isPending} className='' {...register("name")} />

            <p className=' text-red-500'>{errors.name ? (errors?.name?.message) : null}</p>

          </div>
        </div>
        <ToggleLoading  isLoading={FORM_MUTATION.isPending}>

          <Button className=' w-full' type='submit'>{`Add ${FORM_NAME}`}</Button>
        </ToggleLoading>


      </form>
    </PageContainer>

  )
}

export default Page