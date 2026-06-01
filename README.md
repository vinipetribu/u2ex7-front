# CRUD de Meio de Pagamento

Projeto full stack para gerenciamento de meios de pagamento, com:

- frontend em React + Vite
- backend em Spring Boot
- banco H2

## Funcionalidades

O sistema implementa:

- consulta geral de meios de pagamento
- consulta de um registro específico
- inclusão de novo registro
- alteração de registro existente
- exclusão com confirmação

Cada meio de pagamento possui os campos:

- `id`
- `nome`
- `valorMaximo`
- `tipo`

O `id` é gerado automaticamente no backend com `SEQUENCE` e não é exibido nas telas.

## Tecnologias

### Frontend

- React
- Vite
- CSS
- Fetch API

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 Database
- Bean Validation

## Estrutura do projeto

```text
u2e7/
├── backend/         # API REST + persistência
├── src/             # frontend React
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Endpoints da API

Base URL padrão:

```text
http://localhost:8080
```

Rotas disponíveis:

- `GET /meios-pagamento`
- `GET /meios-pagamento/{id}`
- `POST /meios-pagamento`
- `PUT /meios-pagamento/{id}`
- `DELETE /meios-pagamento/{id}`

Exemplo de payload:

```json
{
  "nome": "Cartão Corporativo",
  "valorMaximo": 4500.00,
  "tipo": "ELETRONICO"
}
```

Valores aceitos para `tipo`:

- `ELETRONICO`
- `FISICO`

## Como rodar

### Backend

Entre na pasta `backend`:

```bash
cd backend
```

Suba a API com:

```bash
mvn spring-boot:run
```

Se o Maven da sua máquina tiver restrições de cache/permissão, você também pode usar:

```bash
mvn -Dmaven.repo.local=../.m2 spring-boot:run
```

A API ficará disponível em:

```text
http://localhost:8080
```

Console do H2:

```text
http://localhost:8080/h2-console
```

Configuração padrão do H2:

```text
JDBC URL: jdbc:h2:file:./data/meio-pagamento-db
Usuário: sa
Senha: (vazia)
```

### Frontend

Na raiz do projeto:

```bash
npm install
npm run dev
```

O frontend normalmente ficará disponível em:

```text
http://localhost:5173
```

Se quiser usar preview de produção:

```bash
npm run build
npm run preview
```

## Configuração da URL da API

Por padrão, o frontend usa:

```text
http://localhost:8080
```

Se precisar alterar, crie um arquivo `.env` na raiz:

```env
VITE_API_BASE_URL=http://localhost:8080
```

O arquivo `.env.example` pode ser usado como referência.

## Fluxo da aplicação

1. A tela inicial lista todos os meios de pagamento.
2. O ícone de consulta abre os dados do registro em modo leitura.
3. O ícone de alteração abre o formulário preenchido para edição.
4. O ícone de exclusão pede confirmação antes de remover.
5. O botão `Incluir` abre o formulário para novo cadastro.

## Dados iniciais

Ao iniciar o backend pela primeira vez, alguns registros de exemplo são inseridos automaticamente:

- Cartão de Crédito
- PIX
- Vale Alimentação

## Arquivos importantes

- `src/App.jsx`: interface e fluxo do CRUD
- `src/services/paymentMethods.js`: consumo da API
- `backend/pom.xml`: dependências do backend
- `backend/src/main/resources/application.properties`: configuração da API e do banco

## Publicação no GitHub

O projeto possui `.gitignore` na raiz para evitar commit de arquivos gerados, como:

- `node_modules/`
- `dist/`
- `backend/target/`
- `backend/data/`
- `.m2/`
- `.env`

Antes de publicar, vale conferir se nenhum arquivo gerado já foi adicionado manualmente ao Git.
