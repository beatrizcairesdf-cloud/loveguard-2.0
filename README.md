# LoveGuard 2.0

O LoveGuard é um app educativo para reconhecer sinais de golpes em relacionamentos digitais e saber como agir. O protótipo foi criado no [Lovable](https://lovable.dev/projects/68576f84-1bf7-474d-909a-1f55ccf262a7) e reúne jornada guiada, simulador de conversas, Desconfiômetro e orientações de privacidade e ajuda. Os resultados das ferramentas são simulados.

## Como abrir no computador

1. Instale o Git e o Node.js 22.12 ou superior. O npm vem com o Node.js.
2. Entre no GitHub com uma conta que tenha acesso ao repositório. Abra o terminal e execute:

   ```sh
   git clone https://github.com/beatrizcairesdf-cloud/loveguard-2.0.git
   cd loveguard-2.0
   npm install
   npm run dev
   ```

   Se você baixou o projeto em ZIP, extraia os arquivos, abra o terminal na pasta que contém o `package.json` e execute apenas os dois comandos do npm.

3. Abra o endereço **Local** que o terminal mostrar. Se o terminal mostrar apenas a raiz, acrescente `/entrar` para abrir a tela de login.
4. Para explorar o protótipo sem criar uma conta, escolha **Testar demonstração sem cadastro**. Na tela seguinte, você pode começar a jornada guiada ou ir direto para o início.

## Configuração local

Se o app indicar que falta a configuração do Supabase, crie um arquivo `.env.local` na pasta do `package.json` com os valores públicos fornecidos pela equipe e reinicie o servidor de desenvolvimento.

```dotenv
VITE_SUPABASE_URL=https://SEU-PROJETO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICA
```

Use a chave pública do projeto. Guarde chaves administrativas apenas no ambiente do servidor.

## Testes e compilação

```sh
npm test
npm run build
```
