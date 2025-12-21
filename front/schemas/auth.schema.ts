import * as Yup from "yup";

export const RegisterSchema = Yup.object().shape({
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

export const LoginSchema = Yup.object().shape({
    email: Yup.string().email("Email inválido").required("El email es requerido"),
    password: Yup.string().required("La contraseña es requerida"),
  });