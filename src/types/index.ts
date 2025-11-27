
export interface Product {
    id: string;
    name: string;
    brand: string;
    price: number;
    originalPrice?: number;
    category: 'clothing' | 'sneakers' | 'accessories';
    images: string[];
    description: string;
    sizes: string[];
    colors: string[];
    isNew?: boolean;
    isTrending?: boolean;
}

export interface CartItem extends Product {
    quantity: number;
    selectedSize: string;
    selectedColor: string;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    image: string;
}
