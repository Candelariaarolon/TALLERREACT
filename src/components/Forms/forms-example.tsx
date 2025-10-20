import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import type { FormValues } from "../../Types/formatValues";
import styles from "./forms-example.module.css";

function parseDateOnly(value: string | undefined) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

export default function FormExample() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
    getValues,
    setError,
    clearErrors,
  } = useForm<FormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      motivo: "",
      telefono: "",
      startDate: "",
      endDate: "",
    },
    mode: "onTouched",
  });

  // 🧠 useState para guardar cambios en tiempo real
  const [formData, setFormData] = useState<FormValues>({
    fullName: "",
    email: "",
    motivo: "",
    telefono: "",
    startDate: "",
    endDate: "",
  });

  // Función para actualizar el estado al cambiar cualquier input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validación personalizada para fechas
  const validateDateRange = () => {
    const { startDate, endDate } = getValues();
    if (!startDate || !endDate) {
      clearErrors(["startDate", "endDate"]);
      return true;
    }
    const s = parseDateOnly(startDate);
    const e = parseDateOnly(endDate);
    if (s && e && s.getTime() <= e.getTime()) {
      clearErrors(["startDate", "endDate"]);
      return true;
    }
    setError("startDate", { type: "validate", message: "El inicio debe ser <= al fin" });
    setError("endDate", { type: "validate", message: "El fin debe ser >= al inicio" });
    return false;
  };

  // Enviar formulario a WhatsApp
  const onSubmit = async (data: FormValues) => {
    if (!validateDateRange()) return;
    await new Promise((r) => setTimeout(r, 600));

    const mensaje = `Hola Candelaria! Soy ${data.fullName} (${data.email}, ${data.telefono}).
Te contacto por el siguiente motivo: ${data.motivo}.
Fecha de inicio: ${data.startDate}
Fecha de fin: ${data.endDate}`;

    const url = `https://wa.me/5493515315377?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");

    // ✅ Guardamos datos en el estado (por si se necesitan después)
    setFormData(data);
  };

  // 🧹 useEffect: limpiar el formulario después de enviar
  useEffect(() => {
    if (formData.fullName !== "") {
      reset(); // Limpia todos los campos
      setFormData({
        fullName: "",
        email: "",
        motivo: "",
        telefono: "",
        startDate: "",
        endDate: "",
      });
    }
  }, [formData, reset]);

  return (
    <div className={styles.heroPage}>
      {/* Video de fondo */}
      <video className={styles.bgVideo} autoPlay muted loop>
        <source src="/video/videocode.mp4" type="video/mp4" />
        Tu navegador no soporta videos.
      </video>
      
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      <h2>Formulario de Contacto</h2>

      {/* Nombre completo */}
      <div className={styles.formItemContainer}>
        <label>Nombre completo</label>
        <input
          {...register("fullName", {
            required: "El nombre es obligatorio",
            minLength: { value: 3, message: "Mínimo 3 caracteres" },
          })}
          name="fullName"
          value={formData.fullName}
          onChange={handleInputChange}
          placeholder="Nombre completo"
        />
        {errors.fullName && <small style={{ color: "crimson" }}>{errors.fullName.message}</small>}
      </div>

      {/* Email */}
      <div className={styles.formItemContainer}>
        <label>Email</label>
        <input
          {...register("email", {
            required: "El email es obligatorio",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Formato de email inválido",
            },
          })}
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="tuemail@mail.com"
        />
        {errors.email && <small style={{ color: "crimson" }}>{errors.email.message}</small>}
      </div>

      {/* Motivo */}
      <div className={styles.formItemContainer}>
        <label>Motivo</label>
        <input
          type="text"
          {...register("motivo", { required: "El motivo es obligatorio" })}
          name="motivo"
          value={formData.motivo}
          onChange={handleInputChange}
          placeholder="Motivo de la consulta"
        />
        {errors.motivo && <small style={{ color: "crimson" }}>{errors.motivo.message}</small>}
      </div>

      {/* Teléfono */}
      <div className={styles.formItemContainer}>
        <label>Teléfono</label>
        <input
          type="tel"
          {...register("telefono", {
            required: "El número de teléfono es obligatorio",
            pattern: {
              value: /^[0-9+\s()-]+$/,
              message: "Formato de teléfono inválido",
            },
          })}
          name="telefono"
          value={formData.telefono}
          onChange={handleInputChange}
          placeholder="Ej: +54 351 1234567"
        />
        {errors.telefono && <small style={{ color: "crimson" }}>{errors.telefono.message}</small>}
      </div>

      {/* Fechas */}
      <div className={styles.formItemContainer}>
        <label>Rango de fechas</label>
        <div className={styles.dateRangeContainer}>
          <input
            type="date"
            {...register("startDate", { required: "La fecha inicial es obligatoria" })}
            name="startDate"
            value={formData.startDate}
            onChange={handleInputChange}
            onBlur={validateDateRange}
          />
          {errors.startDate && (
            <small style={{ color: "crimson" }}>{errors.startDate.message}</small>
          )}
          <input
            type="date"
            {...register("endDate", { required: "La fecha final es obligatoria" })}
            name="endDate"
            value={formData.endDate}
            onChange={handleInputChange}
          />
          {errors.endDate && (
            <small style={{ color: "crimson" }}>{errors.endDate.message}</small>
          )}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting || !isValid}>
        {isSubmitting ? "Enviando..." : "Enviar por WhatsApp"}
      </button>
    </form>
  </div>
  );
}
