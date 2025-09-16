import { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom"; 
import styles from "./Resumen.module.css";
import Header from "../../components/Header/Header";


export default function Resumen() {
  const { state, dispatch } = useCart();
  const navigate = useNavigate(); 

  const total = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );


  const [nombres, setNombres] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [distrito, setDistrito] = useState("");
  const [direccion, setDireccion] = useState("");
  const [referencia, setReferencia] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");


  const [errors, setErrors] = useState({
    nombres: "",
    apellidos: "",
    distrito: "",
    direccion: "",
    referencia: "",
    celular: "",
    email: "",
  });

 
  const [modal, setModal] = useState(false);
  const [orderItems, setOrderItems] = useState<typeof state.items>([]);

 
  const validateField = (field: string, value: string) => {
    let message = "";

    if (!value.trim()) {
      message = "Campo obligatorio";
    } else {
      if (field === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          message = "Correo inválido";
        }
      }

      if (field === "celular") {
        const phoneRegex = /^[0-9]{9}$/;
        if (!phoneRegex.test(value)) {
          message = "Celular debe tener 9 dígitos";
        }
      }
    }

    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const handleCheckout = () => {
    const fields = { nombres, apellidos, distrito, direccion, referencia, celular, email };
    let hasError = false;

    for (const key in fields) {
      validateField(key, fields[key as keyof typeof fields]);
      if (!fields[key as keyof typeof fields].trim()) {
        hasError = true;
      }
    }

    if (Object.values(errors).some((err) => err !== "") || hasError) {
      return;
    }

    setOrderItems([...state.items]);

    setModal(true);
  };

  if (state.items.length === 0 && !modal) {
    return (
      <div className={styles.emptyContainer}>
        <Header title="Resumen de Compra" showCart={false} />
        <p className={styles.empty}>Tu carrito está vacío 🛒</p>
        <p className={styles.suggestion}>
          Selecciona productos para continuar con tu compra
        </p>
        <button
          onClick={() => navigate("/home")}
          className={styles.goHomeBtn}
        >
          Ir a la tienda
        </button>
      </div>
    );
  }



  return (
    <div className={styles.container}>
      <Header title="Resumen de Compra" showCart={false} />

      {!modal && (
        <>
          <div className={styles.items}>
            {state.items.map((item) => (
              <div key={item.id} className={styles.card}>
                <img src={item.thumbnail} alt={item.title} className={styles.image} />
                <div className={styles.info}>
                  <h2>{item.title}</h2>
                  <p>Precio: ${item.price}</p>
                  <p>Stock: {item.stock}</p>
                  <div className={styles.controls}>
                    <button onClick={() => dispatch({ type: "DECREASE", id: item.id })}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch({ type: "INCREASE", id: item.id })}>+</button>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => dispatch({ type: "REMOVE", id: item.id })}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.total}>Total: ${total}</h2>

          <div className={styles.form}>
            <h2>Datos de envío</h2>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Nombres"
                value={nombres}
                onChange={(e) => {
                  setNombres(e.target.value);
                  validateField("nombres", e.target.value);
                }}
                className={styles.input}
              />
              {errors.nombres && <p className={styles.fieldError}>{errors.nombres}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Apellidos"
                value={apellidos}
                onChange={(e) => {
                  setApellidos(e.target.value);
                  validateField("apellidos", e.target.value);
                }}
                className={styles.input}
              />
              {errors.apellidos && <p className={styles.fieldError}>{errors.apellidos}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Distrito"
                value={distrito}
                onChange={(e) => {
                  setDistrito(e.target.value);
                  validateField("distrito", e.target.value);
                }}
                className={styles.input}
              />
              {errors.distrito && <p className={styles.fieldError}>{errors.distrito}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Dirección"
                value={direccion}
                onChange={(e) => {
                  setDireccion(e.target.value);
                  validateField("direccion", e.target.value);
                }}
                className={styles.input}
              />
              {errors.direccion && <p className={styles.fieldError}>{errors.direccion}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Referencia"
                value={referencia}
                onChange={(e) => {
                  setReferencia(e.target.value);
                  validateField("referencia", e.target.value);
                }}
                className={styles.input}
              />
              {errors.referencia && <p className={styles.fieldError}>{errors.referencia}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="text"
                placeholder="Celular"
                value={celular}
                onChange={(e) => {
                  setCelular(e.target.value);
                  validateField("celular", e.target.value);
                }}
                className={styles.input}
              />
              {errors.celular && <p className={styles.fieldError}>{errors.celular}</p>}
            </div>

            <div className={styles.field}>
              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validateField("email", e.target.value);
                }}
                className={styles.input}
              />
              {errors.email && <p className={styles.fieldError}>{errors.email}</p>}
            </div>

            <button onClick={handleCheckout} className={styles.checkoutBtn}>
              Finalizar compra
            </button>
          </div>
        </>
      )}

      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>¡Compra realizada con éxito!</h2>
            <p>
              Gracias <strong>{nombres} {apellidos}</strong>.
            </p>
            <p>Te enviaremos la confirmación a <strong>{email}</strong>.</p>

            <h3 className={styles.subtitle}>🛒 Resumen de tu pedido:</h3>
            <ul className={styles.orderList}>
              {orderItems.map((item) => (
                <li key={item.id}>
                  {item.title} × {item.quantity} = ${item.price * item.quantity}
                </li>
              ))}
            </ul>

            <p className={styles.totalModal}>Total pagado: ${total}</p>

            <button
              onClick={() => {
                setModal(false);
                dispatch({ type: "CLEAR" }); // 🔹 Vaciar carrito al cerrar
              }}
              className={styles.closeBtn}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
