import { RegisterType } from "@/types/auth.types";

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
    console.log("Esta es mi data de rregister", data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
