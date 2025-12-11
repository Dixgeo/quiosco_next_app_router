import ProductTable from "@/components/products/ProductsTable"
import SearchProductForm from "@/components/products/SearchProductForm";
import Titulo from "@/components/ui/Titulo"
import { prisma } from "@/src/lib/prisma"
import Link from "next/link";
import { notFound } from "next/navigation"

const TAKE=10;

async function getProducts(page: number = 1, query:string = '') {
    const skip = (page -1) * TAKE

    const searchCondition = query.length ? {
        name: {
            contains: query,
            mode: 'insensitive' as const,
        }
    } : {}

    console.log("Page:" , page)
    console.log("TAKE: ", TAKE)
    console.log("Calculando SKIP: ", skip);
    const totalProducts = await prisma.product.count({
        where: searchCondition
    });

    const products = await prisma.product.findMany({
        skip:skip,
        take: TAKE,
        where: searchCondition,
        include: {
            category: true
        }
    })

    
    const totalPages= Math.ceil(totalProducts/TAKE)
    return {products, totalPages}
}

export type ProductsWithCategory = Awaited<ReturnType<typeof getProducts>>

export default async function ProductsPage({searchParams}: {searchParams: { page?: string,search?: string }}){

    const pageString = searchParams.page || '1'
    const query = searchParams.search || ''

    console.log("URL Search Params:", searchParams);
    console.log("Término de Búsqueda (query):", query);

    let page = parseInt(pageString,10)

    if (isNaN(page) || page < 1) {
        page = 1;
    }

    const{products,totalPages} = await getProducts(page,query)

    if(page > totalPages) return notFound()


    return(
        <>
            <Titulo>
                Administrar Productos
            </Titulo>
            <div>
                <Link
                    href={'/admin/products/new'}
                    className="bg-amber-400 w-full lg:w-auto text-xl px-10 py-3 text-center font-bold cursor-pointer"
                >Crear Producto</Link>
            </div>

            <SearchProductForm initialQuery={query} />

            <ProductTable 
                products={{ products, totalPages }}
                currentPage={page}
                totalPages={totalPages}
            />
        </>
    )
}