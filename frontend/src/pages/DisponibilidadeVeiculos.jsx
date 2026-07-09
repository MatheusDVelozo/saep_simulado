import { Link, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

function ordenarPorModelo(veiculos) {
  const ordenados = [];

  for (const veiculo of veiculos) {
    let posicao = 0;

    while (
      posicao < ordenados.length &&
      ordenados[posicao].modelo.localeCompare(veiculo.modelo, "pt-BR") <= 0
    ) {
      posicao += 1;
    }

    ordenados.splice(posicao, 0, veiculo);
  }

  return ordenados;
}

function lerUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem("usuario"));
  } catch {
    return null;
  }
}

export default function DisponibilidadeVeiculos() {
  const navigate = useNavigate();
  const usuario = useMemo(() => lerUsuarioLogado(), []);
  const [veiculos, setVeiculos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagem, setMensagem] = useState(null);

  async function carregarVeiculosDisponiveis() {
    setCarregando(true);
    try {
      const { data } = await api.get("/veiculos/disponiveis/lista");
      setVeiculos(ordenarPorModelo(data));
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    carregarVeiculosDisponiveis();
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
          <h1>Veiculos Disponiveis</h1>
          <p>
            {usuario?.nome
              ? `Usuario logado: ${usuario.nome}`
              : "Veiculos com quantidade acima do estoque minimo."}
          </p>
        </div>

        <nav className="menu-acoes">
          <Link className="botao" to="/principal">
            Pagina principal
          </Link>
          <Link className="botao" to="/veiculos">
            Cadastro de veiculos
          </Link>
          <button type="button" className="botao" onClick={handleLogout}>
            Sair
          </button>
        </nav>
      </header>

      {mensagem && (
        <div className={`alerta alerta--${mensagem.tipo}`}>
          {mensagem.texto}
          <button type="button" onClick={() => setMensagem(null)}>
            fechar
          </button>
        </div>
      )}

      <section className="cartao">
        <div className="cabecalho-lista">
          <h2>Lista de disponibilidade</h2>
          <button type="button" className="botao" onClick={carregarVeiculosDisponiveis}>
            Atualizar
          </button>
        </div>

        {carregando ? (
          <p>Carregando...</p>
        ) : veiculos.length === 0 ? (
          <p>Nenhum veiculo acima do estoque minimo foi encontrado.</p>
        ) : (
          <div className="grade-veiculos">
            {veiculos.map((veiculo) => (
              <article className="veiculo-card" key={veiculo.id}>
                <div>
                  <h3>
                    {veiculo.marca} {veiculo.modelo}
                  </h3>
                  <p>{veiculo.cor} - {veiculo.tipo}</p>
                </div>

                <dl className="detalhes-veiculo">
                  <div>
                    <dt>Capacidade</dt>
                    <dd>{veiculo.capacidade}</dd>
                  </div>
                  <div>
                    <dt>Disponivel</dt>
                    <dd>{veiculo.quantidadeDisponivel}</dd>
                  </div>
                  <div>
                    <dt>Estoque minimo</dt>
                    <dd>{veiculo.estoqueMinimo}</dd>
                  </div>
                  <div>
                    <dt>Valor</dt>
                    <dd>R$ {Number(veiculo.valorLocacao).toFixed(2)}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
