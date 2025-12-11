import { prisma } from "@/src/lib/prisma"
import { notFound } from "next/navigation"
import Titulo from '@/components/ui/Titulo'
import EditProductsForm from "@/components/products/EditProductForm"
import ProductForm from "@/components/products/ProductForm"
import GoBackButton from "@/components/ui/GoBackButton"

async function getProductById(id:number) {
    const product = await prisma.product.findUnique({
        where: {
            id
        }
    })
    if(!product){
        notFound()
    }
    return product
}

export default async function EditProductsPage({params}: {params: {id: string}}){
    const product = await getProductById(+params.id)
    console.log(product)
    return(
        <>
            <Titulo>
                Editar Producto: {product.name}
            </Titulo>
            <div>
                <GoBackButton />
            </div>
            <EditProductsForm> <ProductForm product = {product} /></EditProductsForm>
        
        </>
    )
}