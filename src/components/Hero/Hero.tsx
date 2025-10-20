import { useNavigate } from "react-router-dom"
import "./Hero.css"

function Hero() {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate("/login") // o la ruta donde tengas tu login
  }

  return (
    <div className="hero">
      <video className="bg-video" autoPlay muted loop>
        <source src="/video/videocode.mp4" type="video/mp4" />
        Tu navegador no soporta videos.
      </video>

      <div className="hero-overlay">
        <h1>Software Developer</h1>
        <p>Candelaria Rolón</p>
        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  )
}

export default Hero
