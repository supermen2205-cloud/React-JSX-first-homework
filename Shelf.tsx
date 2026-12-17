import type {Product, ShelfProduct} from "../types/index";

function Shelf({title, products}: ShelfProduct){
    return (
        <div className="shelf">
            <h2>{title}</h2>
            {products.length === 0 ? (
                <p>Полка пустая</p>
            ) : (
                <ul>
                    {products.map((product:Product) => (
                        <li key={product.id}>{product.name}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default Shelf;