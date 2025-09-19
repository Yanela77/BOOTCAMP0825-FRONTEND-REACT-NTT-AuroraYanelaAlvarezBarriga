// src/components/Header/Header.tsx
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import styles from "./Header.module.css";
import logo from "../../assets/logo.svg";

interface HeaderProps {
  title: string;
  showCart?: boolean;
}

export default function Header({ title, showCart = true }: HeaderProps) {
  const navigate = useNavigate();
  const { state: cart } = useCart();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className={styles.header}>
      <img
        data-testid="logo"   // test
        src={logo}
        alt="Logo"
        className={styles.logo}
        onClick={() => navigate("/home")}
      />
      <h1 data-testid="title" className={styles.title}>{title}</h1>

      <div className={styles.actions}>
        {showCart && (
          <button
            data-testid="cart-button"   // test
            className={styles.cartBtn}
            onClick={() => navigate("/resumen")}
          >
            Ver Carrito (
            {
              cart.items.reduce((total, item) => total + item.quantity, 0)
            }
            )
          </button>
        )}

        <button
          data-testid="logout-button"   // test
          className={styles.logoutBtn}
          onClick={handleLogout}
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
}
