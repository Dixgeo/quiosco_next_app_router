import { z } from 'zod'

export const OrderSchema = z.object({
    name: z.string().min(1, 'Tu nombre es Obligatorio'),
    total: z.number().min(1,'Hay errores en la Orden'),
    order: z.array(z.object({
        id: z.number(),
        name: z.string(),
        quantity:z.number(),
        subtotal:z.number()
    }))
})

export const OrderIdSchema = z.object({
    orderId: z.string().transform((value) => parseInt(value)).refine(value => value >0 , {message: 'Hay errores'})
})

export const ProductSchema = z.object({
    name: z.string().min(1, 'Nombre de producto obligatorio'),
    price: z.number().min(1, 'Precio no válido'),
    //price: z.string().trim().transform((value) => parseFloat(value)).refine((value) => value > 0, {message: 'Precio no válido'}),
    //categoryId: z.string().trim().transform((value) => parseInt(value)).refine((value) => value >0, {message : "La categoria es Obligatoria"}),
    categoryId: z.number().min(1, "La categoria es Obligatoria"),
    image: z.string().min(1, {message: "La imagen es obligatoria"})
})