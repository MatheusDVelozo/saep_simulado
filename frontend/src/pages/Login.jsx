import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState(null);
  const [entrando, setEntrando] = useState(false);

  async function handleSubmit(evento) {
    evento.preventDefault();

    if (!email.trim() || !senha.trim()) {
      setMensagem({ tipo: "erro", texto: "Informe email e senha." });
      return;
    }

    setEntrando(true);
    setMensagem(null);

    try {
      const { data } = await api.post("/auth/login", {
        email: email.trim(),
        senha,
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      navigate("/principal");
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setEntrando(false);
    }
  }

  return (
    <main className="container container--estreito">
      <header className="cabecalho">
        <h1>Login de Usuario</h1>
        <p>Acesse o sistema para consultar e cadastrar veiculos.</p>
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
        <form className="formulario formulario--uma-coluna" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
            />
          </label>

          <div className="acoes-formulario">
            <button type="submit" className="botao botao--primario" disabled={entrando}>
              {entrando ? "Entrando..." : "Entrar"}
            </button>
            <Link className="botao" to="/cadastro">
              Criar usuario
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
