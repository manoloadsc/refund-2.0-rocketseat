import api from "../lib/api";
import { SignUpSchemaType } from "../pages/SignUp";
import { AxiosError } from "axios";
import { SignInSchemaType } from "../pages/SignIn";

export const register = async (values: SignUpSchemaType) => {
  try {
    console.log(values);
    const response = await api.post("/users", {
      name: values.name,
      email: values.email,
      password: values.password,
    });

    return response;
  } catch (error) {
    console.log(error);

    const e = error as AxiosError;

    throw e;
  }
};

export const login = async (values: SignInSchemaType) => {
  try {
    console.log(values);
    const response = await api.post("/sessions", {
      email: values.email,
      password: values.password,
    });

    return response;
  } catch (error) {
    console.log(error);

    const e = error as AxiosError;

    throw e;
  }
};
