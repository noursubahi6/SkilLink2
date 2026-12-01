import { useNavigate } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import { useLogin } from "../../hooks/auth/useLogin";

export default function LoginPage() {
  const navigate = useNavigate();
  const { mutate: login, isPending, error } = useLogin();

  const serverError =
    error?.response?.data?.message ||
    (error ? "تعذّر تسجيل الدخول، تحقق من بياناتك وحاول مرة أخرى." : "");

  const handleLoginSubmit = (formData) => {
    login(formData, {
      onSuccess: () => {
        navigate("/");
      },
    });
  };

  return (
    <LoginForm
      onSubmit={handleLoginSubmit}
      isPending={isPending}
      serverError={serverError}
    />
  );
}