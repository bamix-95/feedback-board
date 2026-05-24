import { useEffect, useState } from "react";
import { axiosInstance } from "../lib/axios";
import type { LoginInput, RegisterInput } from "../schemas/auth.schema";
import useAuthStore from "../stores/auth.store";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../utils/getErrorMessage";

export const useRegister = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const register = async (payload: RegisterInput) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post("/auth/register", payload);
      setUser(response.data.data.user);
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { register, isLoading };
};

export const useLogin = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const login = async (payload: LoginInput) => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.post("/auth/login", payload);
      setUser(response.data.data.user);
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading };
};

export const useLogout = () => {
  const [isLoading, setIsLoading] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const signOut = async () => {
    setIsLoading(true);
    try {
      await axiosInstance.post("/auth/logout");
      logout();
      toast.success("Logged out successfully.");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return { signOut, isLoading };
};

export const useGetMe = () => {
  const [isLoading, setIsLoading] = useState(true);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    const getMe = async () => {
      try {
        const response = await axiosInstance.get("/auth/me");

        setUser(response.data.data.user);
      } catch (error) {
        console.error(error);

        logout();
      } finally {
        setIsLoading(false);
      }
    };

    getMe();
  }, [setUser, logout]);

  return { isLoading };
};
