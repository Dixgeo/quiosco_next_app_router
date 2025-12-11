export function formatCurrency(amount:number){
    return new Intl.NumberFormat('en-US', {
        style:'currency',
        currency: 'USD'
    }).format(amount)
}

export function normalizeText(text: string): string{
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function getImagePath(imagePath: string) {
    const cloudinaryBaseUrl = 'https://res.cloudinary.com'
    if(imagePath.startsWith(cloudinaryBaseUrl)){
        return imagePath
    } else {
        return `/products/${imagePath}.jpg`
    }
}