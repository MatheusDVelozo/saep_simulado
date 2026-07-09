import { PrismaClient, TipoVeiculo } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.veiculo.deleteMany();
  await prisma.usuario.deleteMany();

  // A senha esta em texto puro apenas para simplificar a atividade.
  // Em um sistema real ela NUNCA e guardada assim: use um hash (bcrypt, argon2).
  await prisma.usuario.createMany({
    data: [
      { nome: "Administrador", email: "admin@locadora.com", senha: "123456" },
      { nome: "Maria Souza", email: "maria@locadora.com", senha: "maria123" },
      { nome: "Joao Pereira", email: "joao@locadora.com", senha: "joao123" },
    ],
  });

  await prisma.veiculo.createMany({
    data: [
      {
        modelo: "Onix",
        marca: "Chevrolet",
        cor: "Prata",
        tipo: TipoVeiculo.PASSEIO,
        capacidade: 5,
        valorLocacao: 150.0,
        quantidadeDisponivel: 8,
        estoqueMinimo: 3,
      },
      {
        modelo: "Gol",
        marca: "Volkswagen",
        cor: "Branco",
        tipo: TipoVeiculo.PASSEIO,
        capacidade: 5,
        valorLocacao: 130.5,
        quantidadeDisponivel: 5,
        estoqueMinimo: 2,
      },
      {
        modelo: "Hilux",
        marca: "Toyota",
        cor: "Preto",
        tipo: TipoVeiculo.UTILITARIO,
        capacidade: 5,
        valorLocacao: 320.0,
        quantidadeDisponivel: 3,
        estoqueMinimo: 2,
      },
      {
        modelo: "Strada",
        marca: "Fiat",
        cor: "Vermelho",
        tipo: TipoVeiculo.UTILITARIO,
        capacidade: 2,
        valorLocacao: 210.0,
        quantidadeDisponivel: 4,
        estoqueMinimo: 2,
      },
      {
        modelo: "Biz 125",
        marca: "Honda",
        cor: "Azul",
        tipo: TipoVeiculo.MOTO,
        capacidade: 2,
        valorLocacao: 70.0,
        quantidadeDisponivel: 10,
        estoqueMinimo: 4,
      },
      {
        modelo: "Factor 150",
        marca: "Yamaha",
        cor: "Cinza",
        tipo: TipoVeiculo.MOTO,
        capacidade: 2,
        valorLocacao: 85.0,
        quantidadeDisponivel: 2,
        estoqueMinimo: 3,
      },
    ],
  });

  const usuarios = await prisma.usuario.count();
  const veiculos = await prisma.veiculo.count();
  console.log(`Seed concluido: ${usuarios} usuarios e ${veiculos} veiculos.`);
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
