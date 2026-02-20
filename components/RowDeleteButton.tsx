import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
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
import { Trash } from "lucide-react"


const SUCCESS_MESSAGE = "Row deleted"
const ERROR_MESSAGE = "Failed to delete"

function RowDeleteButton({deleteFrom, RowId}:{deleteFrom:string,RowId:number }) {


const QueryClient = useQueryClient()

    const FORM_MUTATION = useMutation({
    mutationFn: async () => {

      return await axios.delete(`/api/deleteRow/${RowId}`,{data:{deleteFrom}})
    },
    mutationKey: ["deleteRow"],
    onSuccess: () => {

      toast(SUCCESS_MESSAGE)
     QueryClient.invalidateQueries({queryKey:["productList"]})
    },
    onError: () => {
      toast(ERROR_MESSAGE)
    }
  })

  const DeleteHandler = ()=>{

FORM_MUTATION.mutate()
  }
  return (
    <div>

          <ToggleLoading size='sm' isLoading={FORM_MUTATION.isPending}>
             
<Trash  onClick={()=>{DeleteHandler()}}size={20}className=" POINTER hover:text-red-950 text-red-500 POINTER"/>
         

            </ToggleLoading>
           

    </div>
  )
}

export default RowDeleteButton