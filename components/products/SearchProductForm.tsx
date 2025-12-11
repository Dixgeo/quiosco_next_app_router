"use client"

import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react";

interface SearchFormProps{
    initialQuery: string
}

export default function SearchProductForm({initialQuery}: SearchFormProps){
    const router= useRouter();
    const [searchTerm, setSearchTerm] = useState(initialQuery)

    const handleSubmit = (e: FormEvent<HTMLFormElement>)=> {
        e.preventDefault();
        
        const params= new URLSearchParams();

        if(searchTerm.trim()) {
            params.set('search', searchTerm.trim())
        }
        params.set('page','1')
        router.push(`/admin/products?${params.toString()}`)
    }
    return(
        <form onSubmit={handleSubmit} className="mb-8 flex gap-2 p-5">
            <input
                type="text"
                placeholder="Buscar producto por nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-150"
            >
                Buscar
            </button>
        </form>
    ) 
}