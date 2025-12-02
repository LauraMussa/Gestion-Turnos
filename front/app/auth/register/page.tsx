"use client";
import { AuthLayout } from "@/components/autForms/AuthLayout";
import { Divider } from "@/components/autForms/Divider";
import { GoogleButton } from "@/components/autForms/GoogleButton";
import { Input } from "@/components/autForms/input";
import { KoiFishSpotlightImage } from "@/public/vectors/koiFish";
import { useFormik } from "formik";
import * as Yup from "yup";

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, "Muy corto").required("Nombre requerido"),
  email: Yup.string().email("Email inválido").required("Email requerido"),
  password: Yup.string()
    .min(8, "Mínimo 8 caracteres")
    .matches(/[A-Z]/, "Debe tener una mayúscula")
    .required("Contraseña requerida"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
    .required("Confirma tu contraseña"),
});

export default function RegisterPage() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: RegisterSchema,
    onSubmit: (values) => {
      console.log("Register Values:", values);
      // authService.register(...)
    },
  });

  return (
    <AuthLayout
      title="Crear Cuenta"
      subtitle="Únete para reservar tu próxima pieza de arte"
      linkText="¿Ya tienes cuenta?"
      linkAction="Inicia Sesión"
      linkHref="/login"
    >
    
      <form onSubmit={formik.handleSubmit} className="flex z-99  flex-col">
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

        <div className="flex gap-4">
          <div className="w-full">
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
          <div className="w-full">
            <Input
              label="Confirmar"
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmPassword}
              error={formik.errors.confirmPassword}
              touched={formik.touched.confirmPassword}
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
