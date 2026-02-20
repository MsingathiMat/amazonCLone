import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"


type ProductCardProps = {
    Title:string, 
    price:number,
    action:()=>void
    Description:string, 
    imageSrc:string}
export function ProductCard({Title,price,action, Description, imageSrc}:ProductCardProps) {
  return (
    <Card className=" w-[300px]">
      <CardHeader>
        <CardAction className=" TEXT_SECONDARY text-3xl font-bold">{price}</CardAction>
        <CardTitle>{Title}</CardTitle>
     
      <p>{Description}</p>
      </CardHeader>
      <CardContent>
      

 <div className=" w-full h-30 rounded-md relative  overflow-hidden">

         <Image src={`/uploads/images/${imageSrc}`} alt="test"  fill/>
 </div>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button onClick={()=>{action()}} type="submit" className="w-full">
  Add to cart
        </Button>
      
      </CardFooter>
    </Card>
  )
}
