import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";

function lerUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem("usuario"));
  } catch {
    return null;
  }
}

export default function Principal() {
  const navigate = useNavigate();
  const usuario = useMemo(() => lerUsuarioLogado(), []);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
    }
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <main className="container">
      <header className="cabecalho cabecalho--com-acoes">
        <div>
          <h1>Pagina Principal</h1>
          <p>
            {usuario?.nome
              ? `Bem-vindo, ${usuario.nome}. Escolha uma opcao para continuar.`
              : "Escolha uma opcao para continuar."}
          </p>
        </div>

        <button type="button" className="botao" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <section className="opcoes-principal">
        <Link className="opcao-principal" to="/veiculos">
          <span>Cadastro de veiculos</span>
          <strong>Cadastrar, editar, buscar e excluir veiculos da locadora.</strong>
        </Link>

        <Link className="opcao-principal" to="/disponibilidade">
          <span>Veiculos disponiveis</span>
          <strong>Ver apenas os veiculos com quantidade acima do estoque minimo.</strong>
        </Link>
      </section>
    </main>
  );
}
