import AuthLayout from "../components/layouts/AuthLayout";
import Input from "../components/ui/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginInput } from "../schemas/auth.schema";
import Button from "../components/ui/Button";
import { LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { useLogin } from "../hooks/useAuth";
import usePageTitle from "../hooks/usePageTitle";

const LoginPage = () => {
  usePageTitle("Sign In");
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { login, isLoading } = useLogin();

  const onSubmit = async (values: LoginInput) => {
    await login(values);
  };

  return (
    <AuthLayout
      title="Welcome back"
      subTitle="Enter your credentials to access your account"
    >
      <form
        className="space-y-4 w-full"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          id="password"
          label="Password"
          type="password"
          placeholder="********"
          error={errors.password?.message}
          {...register("password")}
        />
        <Button
          label="Sign In"
          icon={LogIn}
          isLoading={isLoading}
          disabled={isLoading}
          fullWidth
        />
        <div className="text-muted text-sm text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-primary hover:text-primary-hover hover:underline underline-offset-2 
            font-medium transition-colors"
          >
            Create one
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default LoginPage;
