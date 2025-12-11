// prisma/seed.ts

// 1. Mantén la importación con nombre (la única que parece funcionar)
import { PrismaClient } from '@/src/generated/prisma/client' 
import { PrismaPg } from '@prisma/adapter-pg'
import "dotenv/config";

import { categories } from './data/categories'
import { products } from './data/products'

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
})
// 2. **ASIGNACIÓN EXPLÍCITA:** Usa `PrismaClient` como TIPO para la variable `prisma`.
// El constructor sigue necesitando el `{}` y `as any` para pasar la validación en tiempo de compilación.
const prisma = new PrismaClient({
    adapter,
})

async function main() {
    try {
        // ¡El autocompletado y el chequeo de tipos para 'category' deberían funcionar ahora!
        await prisma.category.createMany({
            data: categories
        })
        
        await prisma.product.createMany({
            data: products
        })
    } catch (error) {
        console.error("Error durante el seeding:", error);
    }
}
// ... (asegúrate de incluir la ejecución de main().catch().finally() )

main()
    .then(async () =>{
        await prisma.$disconnect()
    })
    .catch(async (e) =>{
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
