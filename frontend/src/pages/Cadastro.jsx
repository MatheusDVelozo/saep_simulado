import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

const FORM_INICIAL = {
  nome: "",
  email: "",
  senha: "",
  confirmarSenha: "",
};

export default function Cadastro() {
  const navigate = useNavigate();
  const [form, setForm] = useState(FORM_INICIAL);
  const [mensagem, setMensagem] = useState(null);
  const [salvando, setSalvando] = useState(false);

  function handleChange(evento) {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  function validarFormulario() {
    const erros = [];

    if (!form.nome.trim()) erros.push("Informe o nome.");
    if (!form.email.trim()) erros.push("Informe o email.");
    if (!form.senha.trim()) erros.push("Informe a senha.");
    if (form.senha && form.senha.length < 6) {
      erros.push("A senha deve ter pelo menos 6 caracteres.");
    }
    if (form.senha !== form.confirmarSenha) {
      erros.push("A confirmacao da senha nao confere.");
    }

    return erros;
  }

  async function handleSubmit(evento) {
    evento.preventDefault();

    const erros = validarFormulario();
    if (erros.length > 0) {
      setMensagem({ tipo: "erro", texto: erros.join(" ") });
      return;
    }

    setSalvando(true);
    setMensagem(null);

    try {
      await api.post("/auth/cadastro", {
        nome: form.nome.trim(),
        email: form.email.trim(),
        senha: form.senha,
      });

      setMensagem({
        tipo: "sucesso",
        texto: "Usuario cadastrado com sucesso. Voce ja pode fazer login.",
      });
      setForm(FORM_INICIAL);

      setTimeout(() => navigate("/login"), 900);
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main className="container container--estreito">
      <header className="cabecalho">
        <h1>Cadastro de Usuario</h1>
        <p>Crie seu acesso para usar o sistema da locadora.</p>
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
            Nome
            <input name="nome" value={form.nome} onChange={handleChange} />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Senha
            <input
              name="senha"
              type="password"
              value={form.senha}
              onChange={handleChange}
            />
          </label>

          <label>
            Confirmar senha
            <input
              name="confirmarSenha"
              type="password"
              value={form.confirmarSenha}
              onChange={handleChange}
            />
          </label>

          <div className="acoes-formulario">
            <button type="submit" className="botao botao--primario" disabled={salvando}>
              {salvando ? "Cadastrando..." : "Cadastrar"}
            </button>
            <Link className="botao" to="/login">
              Ir para login
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
}
