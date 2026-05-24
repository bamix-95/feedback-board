import AuthLayout from "../components/layouts/AuthLayout";
import Input from "../components/ui/Input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "../schemas/auth.schema";
import { UserPlus } from "lucide-react";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";
import { useRegister } from "../hooks/useAuth";
import usePageTitle from "../hooks/usePageTitle";

const RegisterPage = () => {
  usePageTitle("Create Account");
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const { isLoading, register: handleRegister } = useRegister();

  const onSubmit = async (values: RegisterInput) => {
    await handleRegister(values);
  };

  return (
    <AuthLayout
      title="Create an account"
      subTitle="Enter your details to get started"
    >
      <form
        className="space-y-4 w-full"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Input
          id="name"
          label="Full Name"
          type="text"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register("name")}
        />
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
          label="Create account"
          icon={UserPlus}
          isLoading={isLoading}
          disabled={isLoading}
          fullWidth
        />
        <div className="text-muted text-sm text-center">
          Have an account already?{" "}
          <Link
            to="/login"
            className="text-primary hover:text-primary-hover hover:underline underline-offset-2 font-medium transition-colors"
          >
            Sign in
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;
