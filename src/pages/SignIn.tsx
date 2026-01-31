import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { z } from "zod";
import { AxiosError } from "axios";
import { login } from "../services/auth";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const signInSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
});

export type SignInSchemaType = z.infer<typeof signInSchema>;

export function SignIn() {
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();

  // Desestruture direto do useForm (elimina o uso de `form` antes de declarar)
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<SignInSchemaType>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = async (values: SignInSchemaType) => {
    try {
      setIsLoading(true);
      const res = await login(values);
      console.log(res);

      if (res.status === 200) {
        alert("Login realizado com sucesso");
        reset(); // melhor que form.reset()
        auth.save(res.data);
      }
    } catch (error: unknown) {
      const status = (error as AxiosError).response?.status;
      if (status === 401) {
        return alert("Credenciais inválidas");
      }
      alert("Erro ao fazer login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col gap-4"
    >
      <Input
        required
        legend="E-mail"
        type="email"
        placeholder="seu@email.com"
        {...register("email")}
      />
      {errors.email && (
        <span className="text-red-400 text-xs">{errors.email.message}</span>
      )}

      <Input
        required
        legend="Senha"
        type="password"
        placeholder="123456"
        {...register("password")}
      />
      {errors.password && (
        <span className="text-red-400 text-xs">{errors.password.message}</span>
      )}

      <Button type="submit" isLoading={isLoading}>
        Entrar
      </Button>

      <a
        href="/signup"
        className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear"
      >
        Criar conta
      </a>
    </form>
  );
}
