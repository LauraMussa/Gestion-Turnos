"use client";
import { useAuth } from "@/app/context/AuthContext";
import { AuthLayout } from "@/components/autForms/AuthLayout";
import { Divider } from "@/components/autForms/Divider";
import { GoogleButton } from "@/components/autForms/GoogleButton";
import { Input } from "@/components/autForms/input";
import { KoiFishSpotlightImage } from "@/public/vectors/koiFish";
import { registerService } from "@/services/auth.services";
import { useFormik } from "formik";
import * as Yup from "yup";

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, "Muy corto").required("Nombre requerido"),
  email: Yup.string().email("Email inválido").required("Email requerido"),
  password: Yup.string()
    .min(8, "Mínimo 8 caracteres")
    .matches(/[A-Z]/, "Debe tener una mayúscula")
    .required("Contraseña requerida"),
  repeatPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
    .required("Confirma tu contraseña"),
  dateOfBirth: Yup.string(),
});

export default function RegisterPage() {
  const { signup } = useAuth();
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      repeatPassword: "",
      dateOfBirth: "",
    },
    validationSchema: RegisterSchema,
    onSubmit: async () => {
      try {
        await signup(formik.values);
        alert("Exito!");
      } catch (error) {
        console.log("Hubo un error al registrar usuario", error);
        throw error;
      } finally {
        formik.setSubmitting(false);
      }
    },
  });

  return (
    <AuthLayout
      title="Crear Cuenta"
      subtitle="Únete para reservar tu próxima pieza de arte"
      linkText="¿Ya tienes cuenta?"
      linkAction="Inicia Sesión"
      linkHref="/auth/login"
    >
      <form onSubmit={formik.handleSubmit} className="flex z-99 flex-col gap-1">
        {" "}
        {/* gap reducido para mejor flujo */}
        {/* NOMBRE COMPLETO */}
        <Input
          label="Nombre Completo"
          name="name"
          placeholder="Juan Pérez"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.name}
          error={formik.errors.name}
          touched={formik.touched.name}
        />
        {/* EMAIL */}
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="ejemplo@email.com"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          error={formik.errors.email}
          touched={formik.touched.email}
        />
        {/* FECHA DE NACIMIENTO (FILA INDEPENDIENTE) */}
        <Input
          label="Fecha de nacimiento"
          name="dateOfBirth"
          type="date"
          placeholder="" // Dejar vacío para que el navegador muestre dd/mm/aaaa
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.dateOfBirth}
          error={formik.errors.dateOfBirth}
          touched={formik.touched.dateOfBirth}
        />
        {/* CONTRASEÑAS (EN FILA DE 2 COLUMNAS) */}
        <div className="flex gap-4">
          <div className="w-1/2">
            {" "}
            {/* w-1/2 asegura distribución equitativa */}
            <Input
              label="Contraseña"
              name="password"
              type="password"
              placeholder="••••••••"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              error={formik.errors.password}
              touched={formik.touched.password}
            />
          </div>
          <div className="w-1/2">
            <Input
              label="Confirmar" // Label más corto ayuda
              name="repeatPassword"
              type="password"
              placeholder="••••••••"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.repeatPassword}
              error={formik.errors.repeatPassword}
              touched={formik.touched.repeatPassword}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={!formik.isValid || formik.isSubmitting || !formik.dirty}
          className="mt-4 cursor-pointer group relative flex overflow-hidden rounded-sm items-center justify-center bg-gold-text px-8 py-3 transition-all hover:bg-gold-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold-text/20"
        >
          <span className="text-sm font-bold uppercase tracking-widest text-background group-hover:text-white transition-colors duration-300">
            {formik.isSubmitting ? "Creando..." : "Registrarse"}
          </span>
        </button>
        <Divider />
        <GoogleButton text="Registrarse con Google" onClick={() => console.log("Google Register")} />
      </form>
    </AuthLayout>
  );
}
