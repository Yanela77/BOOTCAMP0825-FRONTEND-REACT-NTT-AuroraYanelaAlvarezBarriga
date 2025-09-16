import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import styles from "./Home.module.css";
import Header from "../../components/Header/Header";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  thumbnail: string;
}

interface Category {
  slug: string;
  name: string;
  url: string;
}

export default function Home() {
  const navigate = useNavigate();
  const { dispatch } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(30);

  const categoriesRef = useRef<HTMLDivElement | null>(null);

  const scrollCategories = (direction: "left" | "right") => {
    if (categoriesRef.current) {
      const scrollAmount = 200;
      categoriesRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch(() => setError("Algo salió mal al cargar productos"));
  }, []);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(() => setError("No se pudieron cargar las categorías"));
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch =
      search.length < 3 || p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    dispatch({
      type: "ADD",
      product: {
        id: product.id,
        title: product.title,
        price: product.price,
        stock: product.stock,
        thumbnail: product.thumbnail,
      },
    });
  };

  return (
    <div className={styles.container}>
      <Header title="Tienda NTT" />

      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.input}
        />
        {search && (
          <button onClick={() => setSearch("")} className={styles.clearBtn}>
            ✕
          </button>
        )}
      </div>

      <div className={styles.categoriesWrapper}>
        <button
          className={styles.arrow}
          onClick={() => scrollCategories("left")}
        >
          ◀
        </button>

        <div className={styles.categories} ref={categoriesRef}>
          <button
            className={`${styles.categoryBtn} ${
              selectedCategory === "all" ? styles.active : ""
            }`}
            onClick={() => setSelectedCategory("all")}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              className={`${styles.categoryBtn} ${
                selectedCategory === cat.slug ? styles.active : ""
              }`}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <button
          className={styles.arrow}
          onClick={() => scrollCategories("right")}
        >
          ▶
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}
      <div className={styles.grid}>
        {filteredProducts.slice(0, visibleCount).map((product) => (
          <div key={product.id} className={styles.card}>
            <img
              src={product.thumbnail}
              alt={product.title}
              className={styles.image}
            />
            <h2 className={styles.productTitle}>{product.title}</h2>
            <p className={styles.description}>{product.description}</p>
            <p className={styles.price}>${product.price}</p>
            <p className={styles.stock}>Stock: {product.stock}</p>
            <button
              onClick={() => addToCart(product)}
              className={styles.addBtn}
            >
              Agregar
            </button>
          </div>
        ))}
      </div>

      {visibleCount < filteredProducts.length && (
        <div className={styles.showMoreContainer}>
          <button
            className={styles.showMoreBtn}
            onClick={() => setVisibleCount((prev) => prev + 30)}
          >
            Mostrar más productos
          </button>
        </div>
      )}
    </div>
  );
}
