"use client"
import { useStore } from "@/src/store"
import ProductDetails from "./ProductDetails"
import { useMemo } from "react"
import { formatCurrency } from "@/src/utils"
import {createOrder} from "@/actions/create-order-actions"
import { OrderSchema } from "@/src/schema"
import { toast } from "react-toastify"
import { stat } from "fs"

export default function OrderSummary(){                             
    //definicion de variables y funciones del componente                        
    const order = useStore((state) => state.order)
    const clearOrder = useStore((state) => state.clearOrder)
    const total = useMemo(() => order.reduce((total,item) => total + (item.quantity * item.price), 0) , [order])
   // Comprobaciones
    const handleCreateOrder = async (formData: FormData) =>{
        const data ={
            name: formData.get('name'),
            total,
            order
        }
        
        const result = OrderSchema.safeParse(data)                  //comprobacion lado de cliente
        if(!result.success){
            result.error.issues.forEach((issues) => {
                toast.error(issues.message)
            })
            return
        }
        
        const response = await createOrder(data)                    //comprobacion lado de servidor
        if(response?.errors){
            response.errors.forEach((issues) => {
                toast.error(issues.message)
        })}
        toast.success('Pedido realizado correctamente')
        clearOrder()
    }

    return(                                                                                             //el componente en si
        <aside className="md:h-screen md:overflow-y-scroll md:w-64 lg:w-96 p-5"> 
            <h1 className="text-4xl text-center font-black">Mi pedido</h1>
            {order.length === 0 ? <p className="text-center my-10">El Pedido está vacio</p> : (
                <div className="mt-5">
                    {order.map(item => (
                        <ProductDetails
                            key={item.id}
                            item={item}
                        />
                        
                    ))}
                    <h1 className="text-4xl font-black">Total a pagar: {formatCurrency(total)} </h1>
                    <form className="w-full mt-10 space-y-5" action={handleCreateOrder}>
                        <input
                            type="Text"
                            placeholder="Tu nombre"
                            className="bg-white border border-gray-100 p-2 w-full"
                            name="name"
                            >
                        </input>

                        <input
                            type="submit"
                            className="py-2 rounded uppercase text-white bg-black w-full text-center cursor-pointer"
                            value="Confirmar Pedido">
                                
                        </input>
                    </form>
                </div>
            )}

        </aside>
    )
}