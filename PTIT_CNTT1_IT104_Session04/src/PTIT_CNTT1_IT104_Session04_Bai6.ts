type Product = {
    id: string;
    name: string;
    price: number;
    category: {
        id: string;
        name: string;
    };
    discount?: number; // optional
};
const listProducts: Product[] = [
    {
        id: "P001",
        name: "Áo sơ mi",
        price: 250000,
        discount: 15,
        category: {
            id: "C001",
            name: "Thời trang"
        }
    },
    {
        id: "P002",
        name: "Quần jeans",
        price: 300000,
        discount: 10,
        category: {
            id: "C001",
            name: "Thời trang"
        }
    },
    {
        id: "P003",
        name: "Giày thể thao",
        price: 500000,
        category: {
            id: "C002",
            name: "Giày dép"
        }
    }
]
const getFinalPrice = (product: Product): number => {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}
const printProductInfo = (product: Product): void => {
    const finalPrice = getFinalPrice(product);
    console.log("\nTên: " + product.name);
    console.log("Giá gốc: " + product.price.toFixed(2) + " VNĐ");
    console.log("Giá sau giảm: " + finalPrice.toFixed(2) + " VNĐ");
    console.log("Danh mục: " + product.category.name);
}

listProducts.forEach(printProductInfo);