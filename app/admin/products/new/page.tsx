import AddProductForm from "@/components/products/AddProductForm"
import ProductForm from "@/components/products/ProductForm"
import Titulo from "@/components/ui/Titulo"

export default function CreateProductPage(){
    return(
        <>
            <Titulo>
                Nuevo Producto
            </Titulo>  
            <AddProductForm>
                <ProductForm />
            </AddProductForm>
        </>
    )
}