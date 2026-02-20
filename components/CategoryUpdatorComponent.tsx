import { useMutation, useQuery } from "@tanstack/react-query"
import ToggleLoading from "./ToggleLoading"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Category } from "@/generated/prisma/client"
import axios from "axios"
import { toast } from "sonner"


const SUCCESS_MESSAGE = "Category Updated"
const ERROR_MESSAGE = "Category Failed"
const FORM_NAME = "Category"
function CategoryUpdatorComponent({DefaultValue="None", ProductId}:{DefaultValue:string,ProductId:number }) {


   const FORM_QUERY = useQuery<Category[]>({
    queryFn: async () => {

      return (await axios.get("/api/categories")).data
    },
    queryKey: ["categoryList"]
  })

    const FORM_MUTATION = useMutation({
    mutationFn: async ({categoryId}:{categoryId:string}) => {

      return await axios.patch(`/api/updateProduct/${ProductId}`, {categoryId})
    },
    mutationKey: ["addProduct"],
    onSuccess: () => {

      toast(SUCCESS_MESSAGE)
     
    },
    onError: () => {
      toast(ERROR_MESSAGE)
    }
  })

  const onChangeHandler = (value:string)=>{

FORM_MUTATION.mutate({categoryId:value})
  }
  return (
    <div>

          <ToggleLoading size='sm' isLoading={FORM_QUERY.isPending}>
             

                <Select onValueChange={(value)=>{

onChangeHandler(value)
                }}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={DefaultValue} />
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
           

    </div>
  )
}

export default CategoryUpdatorComponent