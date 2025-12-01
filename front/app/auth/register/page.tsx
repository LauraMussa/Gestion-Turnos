"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import AuthLayout from "@/components/AuthLayout";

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

const RegisterPage = () => {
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
      title="Create Account" 
      subtitle="Únete para empezar a tatuar tu historia."
      imageSrc="/images/tattooStudio9.png" // Usa otra imagen para variar
    >
      <div className="mt-6">
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          
          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-zinc-300">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.name}
              className={`mt-1 block w-full rounded-sm border bg-foreground px-3 py-2 text-font-light shadow-sm focus:outline-none sm:text-sm
                ${formik.touched.name && formik.errors.name ? "border-red-500" : "border-zinc-700 focus:border-gold-500"}
              `}
            />
            {formik.touched.name && formik.errors.name && (
              <p className="mt-1 text-xs text-red-400">{formik.errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-zinc-300">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={`mt-1 block w-full rounded-sm border bg-zinc-950 px-3 py-2 text-white shadow-sm focus:outline-none sm:text-sm
                ${formik.touched.email && formik.errors.email ? "border-red-500" : "border-zinc-700 focus:border-gold-500"}
              `}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-xs text-red-400">{formik.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-zinc-300">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={`mt-1 block w-full rounded-sm border bg-zinc-950 px-3 py-2 text-white shadow-sm focus:outline-none sm:text-sm
                ${formik.touched.password && formik.errors.password ? "border-red-500" : "border-zinc-700 focus:border-gold-500"}
              `}
            />
             {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-xs text-red-400">{formik.errors.password}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-zinc-300">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmPassword}
              className={`mt-1 block w-full rounded-sm border bg-zinc-950 px-3 py-2 text-white shadow-sm focus:outline-none sm:text-sm
                ${formik.touched.confirmPassword && formik.errors.confirmPassword ? "border-red-500" : "border-zinc-700 focus:border-gold-500"}
              `}
            />
             {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-400">{formik.errors.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-sm shadow-sm text-sm font-medium text-black bg-gold-600 hover:bg-gold-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500 mt-4"
          >
            Create Account
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-zinc-400">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-gold-500 hover:text-gold-400">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
