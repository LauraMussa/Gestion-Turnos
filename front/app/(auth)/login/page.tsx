"use client";
import { AuthLayout } from "@/components/autForms/AuthLayout";
import { Divider } from "@/components/autForms/Divider";
import { GoogleButton } from "@/components/autForms/GoogleButton";
import { Input } from "@/components/autForms/input";
import { useFormik } from "formik";
import { AppDispatch } from "@/redux/store";
import { useDispatch } from "react-redux";
import { LoginSchema } from "@/schemas/auth.schema";
import { loginAsync } from "@/redux/features/auth-slice";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const distpatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: LoginSchema,
    onSubmit: async () => {
      try {
        await distpatch(loginAsync(formik.values)).unwrap();
        router.push("/");
      } catch (error) {
        console.log(error);
        throw error;
      }
    },
  });

  return (
    <AuthLayout
      title="Bienvenido"
      subtitle="Ingresa a tu cuenta para gestionar tus turnos"
      linkText="No tienes cuenta?"
      linkAction="Regístrate"
      linkHref="/auth/register"
    >
      <form onSubmit={formik.handleSubmit} className="flex flex-col">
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

        <div className="flex justify-end mb-6 -mt-2">
          <a
            href="#"
            className="text-[10px] text-gray-text hover:text-gold-text transition-colors uppercase tracking-wider"
          >
            Olvidaste tu contraseña?
          </a>
        </div>

        <button
          type="submit"
          disabled={!formik.isValid || formik.isSubmitting}
          className="cursor-pointer group relative flex overflow-hidden rounded-sm items-center justify-center border border-gold-text px-8 py-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gold-text/5"
        >
          <span className="absolute inset-0 w-0 bg-gold-text transition-all duration-400 ease-out group-hover:w-full"></span>
          <span className="relative z-10 text-sm font-bold uppercase tracking-widest text-gold-text group-hover:text-background transition-colors duration-300">
            {formik.isSubmitting ? "Ingresando..." : "Iniciar Sesión"}
          </span>
        </button>

        <Divider />

        <GoogleButton onClick={() => console.log("Google Login")} />
      </form>
    </AuthLayout>
  );
}
