"use client"
import PageContainer from '@/components/PageContainer';
import ToggleLoading from '@/components/ToggleLoading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
import { Toaster } from '@/components/ui/sonner';
import { Textarea } from '@/components/ui/textarea';
import { Category } from '@/generated/prisma/client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import z from 'zod';

// 1.  FORM_SCHEMA
const FORM_SCHEMA = z.object({
  name: z.string().min(4, "Minimum of 4 character - name"),
  description: z.string().min(4, "Minimum of 4 character"),
  price: z.number().positive("Positive numbers only"),
  stock: z.number().positive("Positive numbers only"),
  categoryId: z.number(),
  imageFile: z.any().refine((imageFile) => imageFile instanceof File, "Image file expected"),

})


// 2.  FORM_TYPE

type FORM_TYPE = z.infer<typeof FORM_SCHEMA>

const SUCCESS_MESSAGE = "Product Added"
const ERROR_MESSAGE = "Product Failed"
const FORM_NAME = "Product"
function Page() {

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FORM_TYPE>({
    defaultValues: {
      name: "",
      description: "",
      price: 1,
      stock: 1,
      imageFile: undefined,
    },
    resolver: zodResolver(FORM_SCHEMA)
  });


  const FORM_QUERY = useQuery<Category[]>({
    queryFn: async () => {

      return (await axios.get("/api/categories")).data
    },
    queryKey: ["categoryList"]
  })

  // FORM_MUTATION 

  const FORM_MUTATION = useMutation({
    mutationFn: async (data: FormData) => {

      return await axios.post("/api/addProduct", data)
    },
    mutationKey: ["addProduct"],
    onSuccess: () => {

      toast(SUCCESS_MESSAGE)
      reset()
    },
    onError: () => {
      toast(ERROR_MESSAGE)
    }
  })
  const [imageUrl, seImageUrl] = useState("")

  console.log(errors)
  const watchedImageValue = watch("imageFile")
  useEffect(() => {

    if (!(watchedImageValue instanceof File)) return

    const generatedImageUrl = URL.createObjectURL(watchedImageValue)

    seImageUrl(generatedImageUrl)

  }, [watchedImageValue])

  const FORM_SUBMIT = (data: FORM_TYPE) => {

    const ConverFormData = new FormData()

    ConverFormData.append("name", data.name)
    ConverFormData.append("description", data.description)

    ConverFormData.append("price", data.price.toString())
    ConverFormData.append("stock", data.stock.toString())
    ConverFormData.append("categoryId", data.categoryId.toString())
    ConverFormData.append("imageFile", data.imageFile)

    FORM_MUTATION.mutate(ConverFormData)
  }
  return (




    <PageContainer Title={`Add ${FORM_NAME}`}>

      <form onSubmit={handleSubmit(FORM_SUBMIT)} className='  relative CENTER flex-col! items-start! gap-4   w-150' >

        <div className=' CENTER gap-10 '>

          <div className='  '>



            <div className=' COL_WRAPPER FULL '>

              <label className=' ml-3 text-gray-700'>Product Name</label>
              <Input disabled={FORM_MUTATION.isPending} type='file' className=' ' onChange={
                (e) => {

                  if (!e.target.files) return

                  setValue("imageFile", e.target.files[0])

                }
              } />



              <p className=' text-red-500'>{errors.imageFile ? String((errors?.imageFile?.message)) : null}</p>

            </div>


            <div className=' COL_WRAPPER FULL '>

              <label className=' ml-3 text-gray-700'>Product Name</label>
              <Input disabled={FORM_MUTATION.isPending} className=' ' {...register("name")} />

              <p className=' text-red-500'>{errors.name ? (errors?.name?.message) : null}</p>

            </div>


            <div className=' COL_WRAPPER FULL'>
              <label className=' ml-3 text-gray-700'>Product Description</label>
              <Textarea disabled={FORM_MUTATION.isPending} className=' h-60' {...register("description")} />
              <p className=' text-red-500'>{errors.description ? (errors?.description?.message) : null}</p>
            </div>

          </div>


          <div>

            <div className=' border  overflow-hidden relative w-60 h-40 mt-6 rounded-md mb-4'>

              {imageUrl && <Image className=' object-cover' src={imageUrl} alt='image' fill />}
            </div>



            <ToggleLoading size='sm' isLoading={FORM_QUERY.isPending}>
              <div className=' COL_WRAPPER FULL'>

                <label className=' ml-3 text-gray-700'>Product Category</label>
                <Select onValueChange={(value)=>{
setValue("categoryId",parseInt(value),{shouldValidate:true})
                }}>
                  <SelectTrigger className="w-full">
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
                <p className=' text-red-500'>{errors.categoryId ? (errors?.categoryId?.message) : null}</p>

              </div>

            </ToggleLoading>
            <div className=' COL_WRAPPER FULL'>

              <label className=' ml-3 text-gray-700'>Product Price</label>
              <Input disabled={FORM_MUTATION.isPending} step={"any"} min={1} type="number" {...register("price", { valueAsNumber: true })} />
              <p className=' text-red-500'>{errors.price ? (errors?.price?.message) : null}</p>

            </div>

            <div className=' COL_WRAPPER FULL'>

              <label className=' ml-3 text-gray-700'>Product Stock</label>
              <Input disabled={FORM_MUTATION.isPending} min={1} type="number" {...register("stock", { valueAsNumber: true })} />

              <p className=' text-red-500'>{errors.stock ? (errors?.stock?.message) : null}</p>
            </div>
          </div>


        </div>
        <ToggleLoading isLoading={FORM_MUTATION.isPending}>

          <Button className=' w-full' type='submit'>{`Add ${FORM_NAME}`}</Button>
        </ToggleLoading>


      </form>
    </PageContainer>
  )
}

export default Page