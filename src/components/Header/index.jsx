export function Header({ openProductInsert }) {
    return (
        <header className="bg-gray-800 text-white p-4 px-20 flex justify-between items-center">
            <h1 className="text-lg font-bold">Escritório do Vinyl</h1>
            <button className="bg-white text-gray-800 px-4 py-2 rounded-md cursor-pointer" onClick={openProductInsert}>
                Adicionar Produto
            </button>
        </header>
    );
}