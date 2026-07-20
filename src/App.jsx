import { useEffect, useState } from "react";
import CategoryTree from "./components/CategoryTree";
import { buildCategoryTree } from "./utils/categoryTree";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await fetch(
          "https://front-challenge-api--pablostefan744.replit.app/api/categories"
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar categorias");
        }

        const data = await response.json();

        console.log("Resposta da API:", data);

        const tree = buildCategoryTree(data);

        setCategories(tree);
      } catch (err) {
        setError("Não foi possível carregar as categorias.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <h2>Carregando categorias...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <h2>{error}</h2>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="app">
        <h2>Nenhuma categoria encontrada.</h2>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Árvore de Categorias</h1>

      <CategoryTree categories={categories} />
    </div>
  );
}

export default App;