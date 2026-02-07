export function ProductCard({ product }) {
    const { name, description, price, image } = product;

    return (
        <div className="border border-gray-300 rounded-md p-4">
            <img src={image} alt={name} className="w-full object-cover rounded-md" />
            <div className="text-lg font-bold mt-4">{name}</div>
            <div className="text-sm text-gray-500">{description}</div>
            <div className="text-lg font-bold">R$ {price}</div>
        </div>
    );
}