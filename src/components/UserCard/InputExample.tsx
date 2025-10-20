import styles from './InputExample.module.css'
import UserCardItem from './UserCardItem/UserCardItem';

function InputExample() {
  const materias = [
    { name: "Programación I", email: "C++" },
    { name: "Programación II", email: "C++ y Programación Orientada a Objetos" },
    { name: "Programación III", email: "C++ y Programación Orientada a Objetos" },
    { name: "Bases de Datos I", email: "SQL, relacionales y no relacionales" },
    { name: "Arquitectura de Software I", email: "Página web con lenguaje GO" },
  ];

  return (
    <div className={styles.Container}>
      <h2>Materias Aprobadas Relevantes</h2>

      {/* 🔁 Renderizado dinámico */}
      {materias.map((materia, index) => (
        <UserCardItem key={index} name={materia.name} email={materia.email} />
      ))}

      <div className={styles.note}>
        <p>Nota: Las materias aprobadas son relevantes para el desarrollo de software y la programación.</p>
      </div>
    </div>
  );
}

export default InputExample;
