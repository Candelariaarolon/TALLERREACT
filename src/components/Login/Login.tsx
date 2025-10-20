import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/AuthHook";
import styles from "./Login.module.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username.trim() === "") {
      alert("Por favor, ingresá tu nombre para continuar.");
      return;
    }

    login(1, username, `${username}@example.com`);
    navigate("/curriculum", { replace: true });

  
  };

  return (
    <div className={styles.loginPage}>
      {/* Video de fondo */}
      <video className={styles.bgVideo} autoPlay muted loop>
        <source src="/video/videocode.mp4" type="video/mp4" />
        Tu navegador no soporta videos.
      </video>

      {/* Card del login */}
      <div className={styles.card}>
        <h2>Bienvenido</h2>
        <p>Ingresá tu nombre para continuar</p>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Tu nombre"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
