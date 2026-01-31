import { useRef, useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { z } from "zod";
import { register } from "../services/auth";
import { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";

const SignUpSchema = z
  .object({
    name: z.string().trim().min(1, "Nome obrigatório"),
    email: z.string().trim().email("E-mail inválido"),
    password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
    passwordConfirm: z.string(),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "As senhas não coincidem",
    path: ["passwordConfirm"],
  });

export type SignUpSchemaType = z.infer<typeof SignUpSchema>;

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setIsLoading(true);

      const data = SignUpSchema.parse({
        name,
        email,
        password,
        passwordConfirm,
      });

      const response = await register(data);
      console.log(response);

      if (response.status === 201) {
        alert("Usuário cadastrado com sucesso");

        // reset do formulário
        formRef.current?.reset();
        setName("");
        setEmail("");
        setPassword("");
        setPasswordConfirm("");
        // redirecionar (ex.: para login ou home)
        navigate("/"); // ou navigate("/login", { replace: true })
      }
    } catch (error: unknown) {
      if ((error as AxiosError).status === 409) {
        alert("Email já cadastrado");
      }
    } finally {
      setIsLoading(false);
    }
    // form.reset();

    // try {
    //   setIsLoading(true);

    //   const data = SignUpSchema.parse({
    //     name,
    //     email,
    //     password,
    //     passwordConfirm,
    //   });

    //   console.log(data);
    // } catch (error) {
    //   if (error instanceof ZodError) {
    //     return alert(error.issues[0].message);
    //   }

    //   alert("Erro ao cadastrar usuário");
    // } finally {
    //   setIsLoading(false);
    // }
  }

  return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
      <Input
        required
        legend="Name"
        placeholder="Seu nome"
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        required
        legend="E-mail"
        type="email"
        placeholder="seu@email.com"
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        required
        legend="Senha"
        type="password"
        placeholder="123456"
        onChange={(e) => setPassword(e.target.value)}
      />

      <Input
        required
        legend="Confirmação da Senha"
        type="password"
        placeholder="123456"
        onChange={(e) => setPasswordConfirm(e.target.value)}
      />

      <Button type="submit" isLoading={isLoading}>
        Cadastrar
      </Button>

      <a
        href="/"
        className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear"
      >
        Já tenho uma conta
      </a>
    </form>
  );
}
