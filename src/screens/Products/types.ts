

interface CategoryItem{
    creationAt:string,
    id:number,
    image:string,
    name:string,
    slug:string,
    updatedAt:string,
}

interface ProductItem{
    category:CategoryItem,
    creationAt:string,
    description:string,
    id:number,
    images:string[],
    price:number,
    slug:string,
    title:string,
    updatedAt:string
}

export type{ProductItem}