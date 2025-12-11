import ProductCard from "@/components/products/productCard"
import { prisma } from "@/src/lib/prisma"
import Titulo from "@/components/ui/Titulo"

async function getProducts(category:string) {
    const products = await prisma.product.findMany({
        where: {
            category:{
                slug: category
            }
        }
    })
    return products
}

export default async function OrderPage({params}: {params: {category :string}}){
    const products = await getProducts(params.category)

    return(
        <>
        <Titulo>
            Elige y personaliza tu pedido a continuacion
        </Titulo>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3  2xl:grid-cols-4  gap-4 items-start">
            {products.map(product =>(
                <ProductCard 
                    key={product.id}
                    product={product}
                />
            ))}
        </div>
        </>
    )
}