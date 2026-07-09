import { Router } from "express";
import { prisma } from "../prisma";
import { ErroHttp } from "../middlewares/erroHandler";

export const authRouter = Router();

type DadosUsuario = {
  nome: string;
  email: string;
  senha: string;
};

function texto(valor: unknown) {
  return typeof valor === "string" ? valor.trim() : "";
}

function validarEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function criarToken(usuario: { id: number; nome: string; email: string }) {
  const conteudo = JSON.stringify({
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    criadoEm: new Date().toISOString(),
  });

  return Buffer.from(conteudo).toString("base64");
}

function validarCadastro(corpo: any): DadosUsuario {
  const nome = texto(corpo.nome);
  const email = texto(corpo.email).toLowerCase();
  const senha = texto(corpo.senha);
  const erros: string[] = [];

  if (!nome) erros.push("Informe o nome.");
  if (!email) erros.push("Informe o email.");
  if (email && !validarEmail(email)) erros.push("Informe um email valido.");
  if (!senha) erros.push("Informe a senha.");
  if (senha && senha.length < 6) erros.push("A senha deve ter pelo menos 6 caracteres.");

  if (erros.length > 0) {
    throw new ErroHttp(400, erros.join(" "));
  }

  return { nome, email, senha };
}

authRouter.post("/cadastro", async (req, res, next) => {
  try {
    const dados = validarCadastro(req.body);

    const emailEmUso = await prisma.usuario.findUnique({
      where: { email: dados.email },
    });

    if (emailEmUso) {
      throw new ErroHttp(409, "Este email ja esta cadastrado.");
    }

    const usuario = await prisma.usuario.create({
      data: dados,
      select: { id: true, nome: true, email: true, criadoEm: true },
    });

    res.status(201).json({ usuario });
  } catch (erro) {
    next(erro);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const email = texto(req.body.email).toLowerCase();
    const senha = texto(req.body.senha);

    if (!email || !senha) {
      throw new ErroHttp(400, "Informe email e senha.");
    }

    const usuario = await prisma.usuario.findUnique({ where: { email } });

    if (!usuario || usuario.senha !== senha) {
      throw new ErroHttp(401, "Email ou senha invalidos.");
    }

    const usuarioLogado = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    };

    res.json({
      token: criarToken(usuarioLogado),
      usuario: usuarioLogado,
    });
  } catch (erro) {
    next(erro);
  }
});
