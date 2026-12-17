import './App.css'
import Shelf from './components/Shelf'
import type {Product} from "./types"

function App() {
  const products: Product[] = [
    { id: 1, name: "Ноутбук", category: "Техника" },
    { id: 2, name: "Телефон", category: "Техника" },
    { id: 3, name: "Наушники", category: "Техника" },
    { id: 4, name: "Стол", category: "Мебель" },
    { id: 5, name: "Стул", category: "Мебель" }
  ];

  const technology = products.filter(product=>product.category === "Техника");
  const furniture = products.filter(product=>product.category === "Мебель");
  
  return(
    <div className="app">
        <h1>Домашняя работа</h1>
        <div className="shelves">
            <Shelf title='Техника' products={technology}/>
            <Shelf title="Мебель" products={furniture}/>
        </div>
    </div>
  )
}

export default App;
