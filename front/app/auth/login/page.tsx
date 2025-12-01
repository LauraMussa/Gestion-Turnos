"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";
import ThemeSideBar from "@/components/ThemeSideBar";

// Esquema de Validación
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Email inválido").required("El email es requerido"),
  password: Yup.string().required("La contraseña es requerida"),
});

const LoginPage = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: LoginSchema,
    onSubmit: (values) => {
      console.log("Login Values:", values);
      // Aquí iría tu lógica de authService.login(values)
      alert("Login enviado (check console)");
    },
  });

  return (
    <AuthLayout 
      title="Welcome back" 
      subtitle="Ingresa a tu cuenta para gestionar tus turnos."
      imageSrc="/images/tattooStudio8.png" // Asegúrate de tener esta imagen
    >
      <div className="mt-6">
        <form onSubmit={formik.handleSubmit} className="space-y-6">
      
          
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-zinc-300">
              Email address
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                className={`
                  block w-full rounded-sm border bg-zinc-950 px-3 py-2 text-white placeholder-zinc-500 shadow-sm focus:outline-none sm:text-sm transition-colors
                  ${formik.touched.email && formik.errors.email 
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
                    : "border-zinc-700 focus:border-gold-500 focus:ring-gold-500 hover:border-zinc-600"
                  }
                `}
              />
              {/* Error Message */}
              {formik.touched.email && formik.errors.email && (
                <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle size={12} /> {formik.errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-zinc-300">
              Password
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className={`
                  block w-full rounded-sm border bg-zinc-950 px-3 py-2 text-white placeholder-zinc-500 shadow-sm focus:outline-none sm:text-sm transition-colors
                  ${formik.touched.password && formik.errors.password 
                    ? "border-red-500 focus:border-red-500" 
                    : "border-zinc-700 focus:border-gold-500 hover:border-zinc-600"
                  }
                `}
              />
              {formik.touched.password && formik.errors.password && (
                <p className="mt-2 flex items-center gap-1 text-xs text-red-400">
                  <AlertCircle size={12} /> {formik.errors.password}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-gold-600 focus:ring-gold-500"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-400">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-gold-500 hover:text-gold-400">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-sm border border-transparent bg-gold-600 py-2 px-4 text-sm font-medium text-black shadow-sm hover:bg-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 transition-all"
            >
              Sign in
            </button>
          </div>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-zinc-900 px-2 text-zinc-400">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              className="inline-flex w-full justify-center items-center gap-2 rounded-sm border border-zinc-700 bg-zinc-800 py-2 px-4 text-sm font-medium text-zinc-300 shadow-sm hover:bg-zinc-700 focus:outline-none transition-colors"
            >
              {/* Google SVG Logo */}
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-zinc-400">
          Not a member?{" "}
          <Link href="/auth/register" className="font-medium text-gold-500 hover:text-gold-400">
            Register now
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
