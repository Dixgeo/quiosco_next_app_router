import {create} from 'zustand'
import {OrderItem} from './types'
import { Product } from './generated/prisma/client'
import { ProductInclude } from './generated/prisma/models'

//esto gestiona toda la lógica de la parte de la tienda como tal

//definimos la interfaz con las variables y funciones que vaya a utilizar
interface Store{
    order: OrderItem[]
    addToCart: (product: Product) => void
    increaseQuantity: (id:Product['id']) => void
    decreaseQuantity: (id:Product['id']) => void
    deleteProduct:(id:Product['id'])=>void
    clearOrder:()=>void
}
export const useStore = create<Store>((set,get) => ({
    order: [], 

    addToCart:(product) => {
        const{categoryId, image, ...data} = product
        let order : OrderItem[] = []
        //si encuentra el mismo producto en la orden incrementa la cantidad y el subtotal de ese producto
        if(get().order.find(item => item.id === product.id)){
            order=get().order.map(item => item.id === product.id ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: item.price * (item.quantity+1)
            } : item )
        }else{
            //si no lo encuentra lo añade
           order = [...get().order, {
                ...data,
                quantity:1,
                subtotal:1*product.price
            }]
        }

        console.log(data)

        set(()=> ({
            order
        }))
    },
    increaseQuantity: (id) => {
        set((state)=> ({
            order: state.order.map(item => item.id === id ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: item.price * (item.quantity+1)
            } : item )
        }))
    },
    decreaseQuantity: (id) => {
        set((state)=> ({
            order: state.order.map(item => item.id === id ? {
                ...item,
                quantity: item.quantity - 1,
                subtotal: item.price * (item.quantity-1)
            } : item )
        }))
    },
    deleteProduct: (id) => {
        set((state) => ({
            order: state.order.filter(item => item.id !== id)
        }))
    },
    clearOrder: () => {
        set(() => ({
            order: []
        }))
    }
}))
