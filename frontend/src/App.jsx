import { Navigate, Route, Routes } from "react-router-dom";
import Cadastro from "./pages/Cadastro";
import CadastroVeiculo from "./pages/CadastroVeiculo";
import DisponibilidadeVeiculos from "./pages/DisponibilidadeVeiculos";
import Login from "./pages/Login";
import Principal from "./pages/Principal";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/principal" element={<Principal />} />
      <Route path="/veiculos" element={<CadastroVeiculo />} />
      <Route path="/disponibilidade" element={<DisponibilidadeVeiculos />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
