import { Routes, Route } from "react-router-dom";
import LoginPage from "../usecases/pages/LoginPage";
import RegisterPage from "../usecases/pages/RegisterPage";
import DashboardPage from "../usecases/pages/DashboardPage";
import ProfilPage from "../usecases/pages/ProfilPage";
import ParametresPage from "../usecases/pages/ParametresPage";
import AidePage from "../usecases/pages/AidePage";
import HomePage from "../usecases/pages/HomePage";
import DashboardLayout from "../components/DashboardLayout";

function AppRouter() {
  return (
    <Routes>
      <Route element={<DashboardLayout children={undefined} />}></Route>
      <Route path="/" element={<HomePage />} />
      <Route path="/log" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/profil" element={<ProfilPage />} />
      <Route path="/parametres" element={<ParametresPage />} />
      <Route path="/aide" element={<AidePage />} />
    </Routes>
  );
}

export default AppRouter;
