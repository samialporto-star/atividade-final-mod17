import { mockedProducts } from "../../__mocks__/products";
import { ProductList } from "../../components/ProductList";
import { useState, useEffect } from "react";
import { Header } from "../../components/Header";
import { ProductInsert } from "../../components/ProductInsert";

export function HomePage() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isProductInsertOpen, setIsProductInsertOpen] = useState(false);

    // Funções para abrir e fechar o formulário de inserção de produto
    const openProductInsert = () => setIsProductInsertOpen(true);
    const closeProductInsert = () => setIsProductInsertOpen(false);

    // Função para adicionar um novo produto
    const handleAddProduct = ({ name, description, price, image }) => {
        const newProduct = {
            id: products.length + 1,
            name,
            description,
            price,
            image,
        };

        setProducts([...products, newProduct]);
    }

    useEffect(() => {
        // Simular o carregamento dos produtos
        setTimeout(() => {
            setProducts(mockedProducts);
            setIsLoading(false);
        }, 1000);
    }, []);

    // Se estiver carregando, exibir uma mensagem de carregamento
    if (isLoading) {
        return (
            <main className="flex justify-center items-center h-screen w-full">
                <div className="text-2x1 font-bold">Carregando...</div>
            </main>
        );
    }

    // Se não estiver carregando, exibir os produtos
    return (
        <>
            <Header openProductInsert={openProductInsert} />
            <main>
                {isProductInsertOpen ? (
                    <ProductInsert
                        closeProductInsert={closeProductInsert}
                        handleAddProduct={handleAddProduct}
                    />
                ) : (
                    <ProductList products={products} />
                )}
            </main>
        </>
    );
}