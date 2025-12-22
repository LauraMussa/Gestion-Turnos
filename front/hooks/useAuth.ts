import { clearError, logout } from "@/redux/features/auth-slice";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, isAuth, loading, error } = useSelector((state: RootState) => state.auth);

  const router = useRouter();
  
  const handleLogout = () => {
    dispatch(logout());
    router.push("/login");
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    user,
    token,
    isAuth,
    loading,
    error,
    logout: handleLogout,
    clearError: clearAuthError,
  };
};
