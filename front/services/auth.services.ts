import { LoginType, RegisterType } from "@/types/auth.types";

export const registerService = async (values: RegisterType) => {
  try {
    const response = await fetch("http://localhost:3001/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error al registrar usuario");
    }
    const data = await response.json();

    localStorage.setItem("token", data.access_token);
    console.log("Esta es mi data de register", data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const loginService = async (values: LoginType) => {
  try {
    const response = await fetch("http://localhost:3001/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Error al loguear usuario");
    }
    const data = await response.json();

    localStorage.setItem("token", data.access_token);
    console.log("Esta es mi data de login", data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
