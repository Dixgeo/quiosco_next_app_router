"use client"

import { ProductsWithCategory } from "@/app/admin/products/page"
import { Category, Product } from "@/src/generated/prisma/client"
import { formatCurrency } from "@/src/utils"
import Link from "next/link"
import { usePathname, useSearchParams, useRouter } from "next/navigation"

type ProductTableProps = {
    products: ProductsWithCategory
    currentPage:number
    totalPages:number
}


export default function ProductTable({products,currentPage,totalPages}: ProductTableProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter()
    
    const handlePageChange=(newPage: number)=>{
        const params = new URLSearchParams(searchParams);
        params.set('page', newPage.toString())

        router.push(`${pathname}?${params.toString()}`)
    }

    if (!products.products || products.products.length=== 0){
        return <p className="text-center mt-10">No hay productos disponibles.</p>
    }

    const pageNumbers: number[] = [];
    for(let i = 1; i<=totalPages;i++){
        pageNumbers.push(i);
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 mt-20">
            <div className="mt-8 flow-root ">
                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8 bg-white p-5 ">
                        <table className="min-w-full divide-y divide-gray-300 ">
                            <thead>
                                <tr>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">
                                        Producto
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                        Precio
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                        Categoría
                                    </th>
                                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                                        <span className="sr-only">Acciones</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {products.products.map((product) => (
                                    <tr key={product.id}>
                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">
                                        {product.name}
                                    </td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                            {formatCurrency(product.price)}
                                        </td> 
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                            {product.category.name}
                                        </td>
                                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                                            <Link
                                                href={`/admin/products/${product.id}/edit`}
                                                className="text-indigo-600 hover:text-indigo-800"
                                            >Editar<span className="sr-only">,{product.name}</span></Link>
                                        </td>
                                    </tr> 
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div className="flex justify-center mt-8 space-x-2">
                {/* Botón Anterior */}
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    &larr; Anterior
                </button>

                {/* Números de página */}
                {pageNumbers.map(number => (
                    <button
                        key={number}
                        onClick={() => handlePageChange(number)}
                        className={`px-3 py-1 border rounded ${
                            number === currentPage ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700'
                        }`}
                    >
                        {number}
                    </button>
                ))}

                {/* Botón Siguiente */}
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    Siguiente &rarr;
                </button>
            </div>
        </div>
    )
}