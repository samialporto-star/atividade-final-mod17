import { ProductCard } from "../ProductCard";

export function ProductList({ products }) {
    return (

        <section className="grid grid-cols-4 gap-4 p-20">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </section>
    )
}