import { useState } from "react";

export function ProductInsert({ closeProductInsert, handleAddProduct }) {
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [price, setPrice] = useState(undefined);

    const resetForm = () => {
        setName("");
        setDescription("");
        setPrice(undefined);
        setImage("");
    }

    const addProduct = ({ name, description, price, image }) => {
        setError("");

        if (!name || !description || !price || !image) {
            setError("Todos os campos são obrigatórios");
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            handleAddProduct({ name, description, price, image });
            resetForm();
            setIsLoading(false);
            closeProductInsert();
        }, 1000);
    }

    return (
        <section className="p-20 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold">Adicionar Produto</h2>
            <div className="flex flex-col gap-2 mt-8">
                {/* Nome */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="name">Nome</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Digite o nome do produto"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border border-gray-300 rounded-md p-2"
                    />
                </div>
                {/* Descrição */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="description">Descrição</label>
                    <input
                        type="text"
                        id="description"
                        name="description"
                        placeholder="Digite a descrição do produto"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="border border-gray-300 rounded-md p-2"
                    />
                </div>
                {/* Preço */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="price">Preço</label>
                    <input
                        type="number"
                        id="price"
                        name="price"
                        placeholder="Digite o preço do produto"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="border border-gray-300 rounded-me p-2"
                    />
                </div>
                {/* Imagem */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="image">Imagem</label>
                    <input
                        type="text"
                        id="image"
                        name="image"
                        placeholder="Digite a URL da imagem do produto"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        className="border border-gray-300 rounded-md p-2"
                    />
                </div>
                {/* Erro */}
                {error && <div className="text-red-500 text-center mt-4">{error}</div>}
                {/* Botões */}
                <div className="flex flex-col gap-4 mt-10">
                    <button
                        className="bg-blue-500 text-white rounded-md p-2 cursor-pointer"
                        onClick={() => addProduct({ name, description, price, image })}
                        disabled={isLoading}
                    >
                        {isLoading ? "Adicionando..." : "Adicionar Produto"}
                    </button>
                    <button
                        className="bg-red-500 text-white rounded-md p-2 cursor-pointer"
                        onClick={closeProductInsert}
                        disabled={isLoading}
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </section>
    );
}