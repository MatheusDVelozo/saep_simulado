# Documentacao do Projeto - Locadora de Veiculos SAEP

## 1. Lista de Requisitos Funcionais
| Codigo | Requisito funcional | Descricao |
|---|---|---|
| RF01 | Cadastrar usuario | O sistema deve permitir cadastrar usuarios informando nome, email e senha. |
| RF02 | Validar cadastro de usuario | O sistema deve validar campos obrigatorios, email valido, senha com no minimo 6 caracteres e impedir email duplicado. |
| RF03 | Realizar login | O sistema deve permitir login com email e senha cadastrados. |
| RF04 | Controlar sessao do usuario | Apos login, o sistema deve armazenar os dados do usuario e permitir logout. |
| RF05 | Exibir pagina principal | Apos login, o sistema deve exibir uma pagina principal com acesso ao cadastro de veiculos e a consulta de veiculos disponiveis. |
| RF06 | Cadastrar veiculo | O sistema deve permitir cadastrar modelo, marca, cor, tipo, capacidade, valor de locacao, quantidade disponivel e estoque minimo. |
| RF07 | Listar veiculos cadastrados | O sistema deve listar todos os veiculos cadastrados. |
| RF08 | Buscar veiculos | O sistema deve permitir buscar veiculos por modelo, marca ou cor. |
| RF09 | Editar veiculo | O sistema deve permitir alterar os dados de um veiculo cadastrado. |
| RF10 | Excluir veiculo | O sistema deve permitir excluir um veiculo cadastrado. |
| RF11 | Validar cadastro de veiculo | O sistema deve validar campos obrigatorios, tipo de veiculo, capacidade, valor, quantidade disponivel e estoque minimo. |
| RF12 | Listar veiculos disponiveis | O sistema deve listar apenas veiculos cuja quantidade disponivel seja maior que o estoque minimo. |
| RF13 | Ordenar veiculos disponiveis | A tela de disponibilidade deve exibir os veiculos em ordem alfabetica por modelo, usando algoritmo de ordenacao implementado no frontend. |
| RF14 | Navegar entre telas | O usuario deve conseguir navegar entre pagina principal, cadastro de veiculos e veiculos disponiveis. |

## 2. Script de Criacao e Populacao do Banco de Dados
O banco utilizado pelo projeto e PostgreSQL. A URL configurada no Prisma e:

```text
postgresql://postgres:senai@localhost:5432/saep?schema=public
```

### 2.1 Criacao das tabelas

```sql
CREATE TYPE "TipoVeiculo" AS ENUM ('PASSEIO', 'UTILITARIO', 'MOTO');
CREATE TYPE "TipoMovimentacao" AS ENUM ('ENTRADA', 'SAIDA');

CREATE TABLE "usuarios" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");

CREATE TABLE "veiculos" (
    "id" SERIAL NOT NULL,
    "modelo" TEXT NOT NULL,
    "marca" TEXT NOT NULL,
    "cor" TEXT NOT NULL,
    "tipo" "TipoVeiculo" NOT NULL,
    "capacidade" INTEGER NOT NULL,
    "valorLocacao" DOUBLE PRECISION NOT NULL,
    "quantidadeDisponivel" INTEGER NOT NULL DEFAULT 0,
    "estoqueMinimo" INTEGER NOT NULL DEFAULT 1,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "veiculos_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "clientes" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "cpf" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "cnh" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "clientes_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "clientes_cpf_key" ON "clientes"("cpf");
CREATE UNIQUE INDEX "clientes_email_key" ON "clientes"("email");
CREATE UNIQUE INDEX "clientes_cnh_key" ON "clientes"("cnh");

CREATE TABLE "locacoes" (
    "id" SERIAL NOT NULL,
    "clienteId" INTEGER NOT NULL,
    "veiculoId" INTEGER NOT NULL,
    "dataRetirada" TIMESTAMP(3) NOT NULL,
    "dataDevolucao" TIMESTAMP(3) NOT NULL,
    "valorTotal" DOUBLE PRECISION NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "locacoes_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "movimentacoes" (
    "id" SERIAL NOT NULL,
    "veiculoId" INTEGER NOT NULL,
    "usuarioId" INTEGER NOT NULL,
    "tipo" "TipoMovimentacao" NOT NULL,
    "quantidade" INTEGER NOT NULL,
    "dataMovimentacao" TIMESTAMP(3) NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "movimentacoes_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "locacoes"
ADD CONSTRAINT "locacoes_clienteId_fkey"
FOREIGN KEY ("clienteId") REFERENCES "clientes"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "locacoes"
ADD CONSTRAINT "locacoes_veiculoId_fkey"
FOREIGN KEY ("veiculoId") REFERENCES "veiculos"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "movimentacoes"
ADD CONSTRAINT "movimentacoes_veiculoId_fkey"
FOREIGN KEY ("veiculoId") REFERENCES "veiculos"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "movimentacoes"
ADD CONSTRAINT "movimentacoes_usuarioId_fkey"
FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;
```

### 2.2 Populacao inicial

```sql
INSERT INTO "usuarios" ("nome", "email", "senha") VALUES
('Administrador', 'admin@locadora.com', '123456'),
('Maria Souza', 'maria@locadora.com', 'maria123'),
('Joao Pereira', 'joao@locadora.com', 'joao123');

INSERT INTO "veiculos"
("modelo", "marca", "cor", "tipo", "capacidade", "valorLocacao", "quantidadeDisponivel", "estoqueMinimo", "atualizadoEm")
VALUES
('Onix', 'Chevrolet', 'Prata', 'PASSEIO', 5, 150.00, 8, 3, CURRENT_TIMESTAMP),
('Gol', 'Volkswagen', 'Branco', 'PASSEIO', 5, 130.50, 5, 2, CURRENT_TIMESTAMP),
('Hilux', 'Toyota', 'Preto', 'UTILITARIO', 5, 320.00, 3, 2, CURRENT_TIMESTAMP),
('Strada', 'Fiat', 'Vermelho', 'UTILITARIO', 2, 210.00, 4, 2, CURRENT_TIMESTAMP),
('Biz 125', 'Honda', 'Azul', 'MOTO', 2, 70.00, 10, 4, CURRENT_TIMESTAMP),
('Factor 150', 'Yamaha', 'Cinza', 'MOTO', 2, 85.00, 2, 3, CURRENT_TIMESTAMP);
```

### 2.3 Comandos Prisma utilizados no projeto
```bash
cd backend
npm install
npm run setup
npm run seed
npm run dev
```

## 3. Descritivo de Casos de Teste de Software
| Caso | Objetivo | Passos | Resultado esperado |
|---|---|---|---|
| CT01 | Cadastrar usuario com sucesso | Acessar `/cadastro`, preencher nome, email, senha e confirmar senha, clicar em cadastrar. | Usuario cadastrado e redirecionado para login. |
| CT02 | Impedir cadastro com email repetido | Tentar cadastrar um usuario com email ja existente. | Sistema exibe mensagem informando que o email ja esta cadastrado. |
| CT03 | Impedir cadastro com senha curta | Informar senha com menos de 6 caracteres. | Sistema exibe mensagem de validacao. |
| CT04 | Realizar login com sucesso | Acessar `/login`, informar email e senha validos. | Sistema salva a sessao e abre a pagina principal. |
| CT05 | Impedir login invalido | Informar email ou senha incorretos. | Sistema exibe mensagem de email ou senha invalidos. |
| CT06 | Exibir pagina principal | Fazer login com usuario valido. | Pagina principal mostra o nome do usuario e as opcoes de cadastro de veiculos e veiculos disponiveis. |
| CT07 | Realizar logout | Na pagina principal ou disponibilidade, clicar em sair. | Sistema limpa a sessao e volta para login. |
| CT08 | Cadastrar veiculo com sucesso | Acessar cadastro de veiculos, preencher todos os campos validos e salvar. | Veiculo aparece na listagem de cadastrados. |
| CT09 | Validar campos obrigatorios do veiculo | Tentar cadastrar veiculo sem modelo, marca ou cor. | Sistema exibe mensagem solicitando os campos obrigatorios. |
| CT10 | Editar veiculo | Selecionar editar em um veiculo, alterar dados e salvar. | Veiculo atualizado na listagem. |
| CT11 | Excluir veiculo | Selecionar excluir e confirmar. | Veiculo removido da listagem. |
| CT12 | Buscar veiculo | Digitar modelo, marca ou cor na busca e clicar em buscar. | Listagem exibe apenas os veiculos correspondentes. |
| CT13 | Listar veiculos disponiveis | Acessar `/disponibilidade`. | Sistema mostra apenas veiculos com `quantidadeDisponivel > estoqueMinimo`. |
| CT14 | Conferir ordenacao alfabetica | Acessar a tela de disponibilidade. | Veiculos aparecem ordenados alfabeticamente por modelo. |
| CT15 | Bloquear acesso sem login | Remover token do navegador e acessar `/principal` ou `/disponibilidade`. | Sistema redireciona para `/login`. |

## 4. Lista de Requisitos de Infraestrutura
| Item | Requisito |
|---|---|
| Sistema operacional | Windows, Linux ou macOS com suporte a Node.js e PostgreSQL. |
| Node.js | Versao 18 ou superior. |
| Banco de dados | PostgreSQL 14 ou superior. |
| Usuario do banco | Usuario `postgres` com senha `senai`, ou ajuste da URL no arquivo de ambiente. |
| Porta do backend | Porta `3333` disponivel para a API Express. |
| Porta do frontend | Porta `5173` disponivel para o Vite. |
| Backend | Node.js, TypeScript, Express, Prisma, CORS e dotenv. |
| Frontend | Vite, React, React Router DOM e Axios. |
| Gerenciador de pacotes | npm para instalar dependencias e executar scripts. |
| Navegador | Navegador moderno, como Chrome, Edge ou Firefox. |
| Conexao local | Frontend deve acessar a API em `http://localhost:3333`. |

## 5. Rotas Principais do Sistema
| Metodo | Rota | Finalidade |
|---|---|---|
| GET | `/health` | Verificar se a API esta online. |
| POST | `/auth/cadastro` | Cadastrar usuario. |
| POST | `/auth/login` | Autenticar usuario. |
| GET | `/veiculos` | Listar veiculos cadastrados. |
| GET | `/veiculos?busca=termo` | Buscar veiculos por modelo, marca ou cor. |
| GET | `/veiculos/disponiveis/lista` | Listar veiculos acima do estoque minimo. |
| GET | `/veiculos/:id` | Buscar veiculo por id. |
| POST | `/veiculos` | Cadastrar veiculo. |
| PUT | `/veiculos/:id` | Atualizar veiculo. |
| DELETE | `/veiculos/:id` | Excluir veiculo. |
