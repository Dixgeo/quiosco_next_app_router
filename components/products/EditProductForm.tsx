"use client"

import { updateProduct } from "@/actions/update-product-action"
import {ProductSchema} from "@/src/schema"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import { useParams } from "next/navigation"



export default function EditProductsForm({children}: {children : React.ReactNode}){
    const router = useRouter()
    const params = useParams()
    const id = +params.id!
    const handleSubmit = async (formData: FormData) => {
        const priceString = formData.get('price') as string ?? '';
        const categoryIdString = formData.get('categoryId') as string ?? '';

        const data = {
            name: formData.get('name'),
            price: parseFloat(priceString),
            categoryId: parseInt(categoryIdString, 10),
            image: formData.get('image')
       }
       
       const result = ProductSchema.safeParse(data)
       console.log("LOS RESULTADOS SON: ",result)

       if(!result.success){
        result.error.issues.forEach(issue => {
            toast.error(issue.message)
        })
        return
       }

       const response = await updateProduct(result.data, id)
       if(response?.errors){
        response.errors.forEach(issue => {
            toast.error(issue.message)
        })
        return
       }
       toast.success('Producto Actualizado Correctamente')
       router.push('/admin/products')
    }
    return(
        <div className="bg-white mt-10 px-5 py-10 rounded-md shadow-md max-w-3xl mx-auto">
            <form className="space-y-5" action={handleSubmit}>
                {children}
                <input type="submit" className="bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer" value='Guardar Cambios' />
            </form>
        </div>
    )
}