# Girlfriend Website

Um site pessoal construído com Next.js 15, React 19 e TypeScript.

## 🚀 Como rodar o projeto

### Pré-requisitos

- Node.js 18+ instalado
- pnpm instalado (ou npm/yarn)

### Instalação

1. **Instale as dependências:**
   ```bash
   pnpm install
   ```
   
   Ou se você usar npm:
   ```bash
   npm install --legacy-peer-deps
   ```
   
   > **Nota:** Use `--legacy-peer-deps` se houver conflitos de versão do React (alguns pacotes ainda não suportam React 19).

2. **Rode o servidor de desenvolvimento:**
   ```bash
   pnpm dev
   ```
   
   Ou com npm:
   ```bash
   npm run dev
   ```

3. **Abra no navegador:**
   Acesse [http://localhost:3000](http://localhost:3000)

### Scripts disponíveis

- `pnpm dev` - Inicia o servidor de desenvolvimento
- `pnpm build` - Cria a build de produção
- `pnpm start` - Inicia o servidor de produção (após build)
- `pnpm lint` - Roda o linter

## 📝 Notas

- O projeto usa dados mock em memória (não requer banco de dados no momento)
- Para produção, você precisará configurar um banco PostgreSQL e atualizar o arquivo `lib/db.ts`
- O script SQL para criar as tabelas está em `scripts/001-create-tables.sql`

