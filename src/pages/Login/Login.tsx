import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";
import styles from "./Login.module.css";

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [modal, setModal] = useState<string>("");
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("No puede haber campos vacíos");
      return;
    }

    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        console.log("Error API:", errorData);

        if (res.status === 401) {
          setModal("Credenciales incorrectas");
        } else {
          setModal("Algo salió mal, inténtelo más tarde");
        }
        return;
      }

      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/home");
    } catch (err) {
      setModal("Algo salió mal, inténtelo más tarde");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        {/* Logo */}
        <img src={logo} alt="Logo" className={styles.logo} />

        <h1 className={styles.title}>Iniciar Sesión</h1>

        {error && <p className={styles.error}>{error}</p>}

        <form className={styles.form} onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
          />
          <button className={styles.button}>Ingresar</button>
        </form>

        <p className={styles.link} onClick={() => setModal("forgot")}>
          Olvidé Contraseña
        </p>
      </div>

      {/* 🔹 Modal */}
      {modal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            {modal === "forgot" ? (
              <ForgotPassword close={() => setModal("")} />
            ) : (
              <>
                <p>{modal}</p>
                <button
                  onClick={() => setModal("")}
                  className={styles.closeBtn}
                >
                  Cerrar
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

interface ForgotPasswordProps {
  close: () => void;
}

function ForgotPassword({ close }: ForgotPasswordProps) {
  const [email, setEmail] = useState<string>("");
  const [sent, setSent] = useState<boolean>(false);

  const handleSend = () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) {
      alert("Ingrese un correo válido");
      return;
    }
    setSent(true);
  };

  return sent ? (
    <div>
      <p>Correo enviado correctamente </p>
      <button onClick={close} className={styles.closeBtn}>
        Cerrar
      </button>
    </div>
  ) : (
    <div>
      <h2 className={styles.subtitle}>Recuperar Contraseña</h2>
      <input
        type="email"
        placeholder="Ingrese su correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={styles.input}
      />
      <button onClick={handleSend} className={styles.button}>
        Enviar
      </button>
      <button onClick={close} className={styles.closeBtn}>
        Cancelar
      </button>
    </div>
  );
}
