# 1way — site institucional e plataforma de clientes

Aplicativo web da **1way**, startup proprietária do Titan. Hoje entrega:

1. **Página institucional** com os cinco softwares: Titan Core (a base), Titan Livestock, Titan Asset, Titan Mining e Titan Woods.
2. **Gerenciamento de usuários**: cadastro, login, recuperação de senha, perfil e um painel de administração (tipo de acesso e suspensão de contas).

O objetivo é que este app vire a **área de clientes e assinaturas** da 1way. A base (autenticação, perfis, papéis, regras de segurança) já está pensada para isso; clientes e assinaturas ainda **não** existem.

## Stack

| Parte | Escolha |
|---|---|
| Interface | React 19 + TypeScript + Vite |
| Rotas | React Router 7 |
| Autenticação e dados | Firebase Authentication (e-mail e senha) + Cloud Firestore |
| Hospedagem | **Firebase App Hosting** (Cloud Run), com publicação automática a cada push na `main`; o contêiner roda `npm start` (`server.js`, servidor estático sem dependências) |
| Testes | Vitest + Testing Library (interface); Vitest + emulador do Firestore (regras de segurança) |
| Lint | oxlint |

## Rodar localmente (sem criar projeto no Firebase)

Pré-requisitos: Node 24+, Java 21+ (para o emulador do Firestore).

```powershell
npm install
Copy-Item .env.example .env.local     # já vem com VITE_USE_FIREBASE_EMULATORS=true
npm run emulators                     # Auth (9099), Firestore (8085), painel (4000)
npm run dev                           # http://localhost:5174
```

> A porta **8085** (e não a padrão 8080) é proposital: a 8080 é do Keycloak do Titan, que costuma estar no ar na mesma máquina.

Os emuladores guardam tudo em memória: ao encerrá-los, contas e perfis somem. É para desenvolvimento, não para dados reais.

### Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere tipos e gera `dist/` |
| `npm run test` | Testes de interface, do servidor e da configuração (68) |
| `npm run test:rules` | Testes das regras do Firestore (25), sobem o emulador sozinhos |
| `npm start` | Serve o `dist/` como o App Hosting (`PORT` define a porta; padrão 8080) |
| `npm run lint` | oxlint |
| `npm run typecheck` | Só os tipos |

## Primeiro administrador

As regras de segurança **não permitem** que ninguém se torne administrador pelo app (nem o primeiro). Isso é proposital: se o app pudesse, qualquer pessoa também poderia.

1. Crie uma conta normalmente em `/cadastro`.
2. Abra o Firestore (no emulador: painel em `http://127.0.0.1:4000`; em produção: Console do Firebase) e edite o documento `users/{uid}` dessa conta: `role` = `admin`.
3. Atualize a página: o link **Usuários** aparece e `/admin/usuarios` passa a abrir.

O Console do Firebase e o painel do emulador ignoram as regras; é por isso que servem para esse passo.

## Modelo de dados

Coleção `users/{uid}` (um documento por conta do Firebase Auth):

| Campo | Valores | Quem altera |
|---|---|---|
| `uid`, `email` | iguais aos da conta | criados no cadastro; não mudam |
| `displayName` | texto até 120 caracteres | a própria pessoa |
| `role` | `customer` (padrão), `staff`, `admin` | administrador ativo, em **outra** pessoa |
| `status` | `active`, `suspended` | administrador ativo, em **outra** pessoa |
| `createdAt`, `updatedAt` | data do servidor | o próprio Firestore |

Todo o resto do Firestore fica **negado** até alguém liberar de propósito (ex.: futuras coleções `clientes` e `assinaturas`).

## Segurança

- **Quem manda são as regras do Firestore** (`firestore.rules`), não a interface. A interface só esconde botões; as regras impedem de verdade. Elas têm testes (`tests/rules/`) e foram conferidas por mutação: removida a proteção "administrador não altera o próprio acesso", o teste correspondente falha.
- Nenhuma pessoa se promove nem se rebaixa; perfis nunca são apagados; conta `suspended` perde a escrita.
- Mensagens de erro de login não dizem se o e-mail existe; a recuperação de senha também não.
- `.env.local` e chaves de serviço estão no `.gitignore`. A configuração web do Firebase identifica o projeto e **não é segredo**, mas fica no ambiente para não amarrar o código a um projeto.

## Limites conhecidos (leia antes de usar em produção)

- **Suspender não desativa a conta no Firebase Auth.** Suspender bloqueia o app e a escrita no Firestore, mas a pessoa continua autenticada no Firebase (o token vale até 1 hora). Desativar de verdade exige o Admin SDK (uma Cloud Function), ainda não feita.
- **E-mail verificado não é exigido.** O app envia o e-mail de verificação e avisa, mas não bloqueia quem não verificou.
- **Só e-mail e senha.** Login com Google e outros provedores ainda não existe.
- **Eliminação de dados (LGPD)** não é automática: hoje é pedida por e-mail e feita à mão.
- **A política de privacidade é um texto-base** escrito a partir do que o sistema coleta. **Não foi revisada por assessoria jurídica**; revise antes de divulgar.
- **Descrições de Asset, Mining e Woods** são genéricas ("planejado, sobre o mesmo Titan Core"). Ajuste em `src/config/products.ts` quando houver definição.
- Painel de usuários lista no máximo 200 contas e filtra no navegador; para volumes maiores é preciso paginar.

## Publicação (Firebase App Hosting)

O repositório está ligado ao App Hosting: **cada push na `main` gera um lançamento**. O fluxo é:

1. O Google roda `npm ci` e `npm run build` e injeta `FIREBASE_WEBAPP_CONFIG` (a configuração Web do projeto). `build/webappEnv.ts` converte essa variável nas `VITE_FIREBASE_*`, então **não há configuração para copiar** para o repositório.
2. O contêiner sobe com `npm start` (`server.js`): serve a pasta `dist/` na porta da variável `PORT`, com fallback para `index.html` nas rotas do app (`/conta`, `/entrar`...), cache longo para os arquivos com hash e cabeçalhos de segurança. `apphosting.yaml` define CPU, memória e escala (zero instâncias quando ninguém visita).

> **Por que o primeiro lançamento falhou (30/11/2026):** o build passou, mas o contêiner não subiu. O App Hosting espera um *servidor* Node; o site era só arquivos estáticos e não havia `npm start`, então o Cloud Run procurou um `index.js` que não existia (`Cannot find module '/workspace/index.js'`) e desistiu por não ouvir a `PORT`. O `server.js` resolve isso.

### O que o App Hosting NÃO faz (faça uma vez no Console do Firebase)

| Passo | Onde |
|---|---|
| Ativar **E-mail/senha** | Authentication > Método de login |
| Criar o banco **Firestore em modo de produção** (nunca em "modo de teste", que deixa tudo aberto por 30 dias) | Firestore Database |
| **Publicar as regras de segurança** (o App Hosting não as publica) | `npx firebase deploy --only firestore:rules --project way-c5ec0` |
| Incluir o endereço do site em **Domínios autorizados** (o endereço `*.run.app` do serviço e o do App Hosting) | Authentication > Configurações |
| Criar o **primeiro administrador** | seção "Primeiro administrador" acima |

Sem as regras publicadas e sem o domínio autorizado, o site abre, mas cadastro e login não funcionam.

### Alternativa: Firebase Hosting (estático)

O `firebase.json` também tem a configuração de Firebase Hosting (`npm run build` e `npx firebase deploy --only hosting`). Para um site estático como este é a opção mais simples e barata, sem Cloud Run. O App Hosting foi mantido porque a integração com o GitHub já está criada.

## Estrutura

```
src/
  config/      dados da empresa e dos produtos (única fonte do que o site mostra)
  firebase/    configuração do ambiente e inicialização preguiçosa do SDK
  auth/        sessão (AuthContext), guardas de rota, serviço de autenticação
  users/       tipos, papéis e acesso ao Firestore
  pages/       Home, Login, Cadastro, Recuperar senha, Conta, Usuários, Privacidade
  layout/      cabeçalho e rodapé
tests/rules/   testes das regras de segurança contra o emulador
server.js · apphosting.yaml · build/ (configuração do ambiente)
firestore.rules · firebase.json · .env.example
```

O SDK do Firebase (a parte pesada) é carregado sob demanda: a página institucional desenha sem esperar por ele.

## Próximos passos sugeridos

1. Concluir a publicação: passos do Console acima (Auth, Firestore, regras, domínio, primeiro administrador).
2. Revisão jurídica da política de privacidade; termos de uso.
3. **Clientes** (`clientes/{id}` ligados a organizações do Titan) e **planos/assinaturas**, com as regras de segurança correspondentes e o meio de cobrança a definir.
4. Cloud Function para suspender de verdade (Admin SDK) e para eliminar dados a pedido.
5. Integração com o Titan (identidade compartilhada com o Keycloak do Titan, ou vínculo por organização), quando houver decisão sobre o desenho.

## SEO e indexação (1way.com.br)

O build agora pré-renderiza as sete páginas públicas em HTML completo, com React
hidratando as interações no navegador. `src/config/seo.ts` concentra títulos,
descrições, URLs canônicas, imagens de compartilhamento e dados estruturados
(Organization, WebSite, WebPage/AboutPage e BreadcrumbList). A navegação interna
atualiza os mesmos metadados. Não são publicados preços, avaliações ou certificações
que o projeto ainda não tenha.

`npm run build` também gera `dist/sitemap.xml`, `dist/robots.txt`, `dist/app.html`
(área de conta com noindex) e `dist/404.html`. O servidor responde 404 para rotas
inexistentes e normaliza barras finais com redirecionamento 301. As rotas de conta
continuam acessíveis aos robôs para que possam ler a diretiva noindex; robots.txt
não é mecanismo de segurança. As permissões do Firebase continuam responsáveis
pelo acesso aos dados.

O domínio canônico é **https://1way.com.br**. Se ele mudar, atualize `SITE_URL` em
`src/config/seo.ts` e gere um novo build. A metatag de verificação fornecida pelo
proprietário está no `index.html` e permanece em todas as páginas geradas.

Após a publicação, no Google Search Console:

1. Para uma propriedade do tipo **Prefixo do URL**, use `https://1way.com.br/` e
   confirme a verificação pelo método **Tag HTML**. Se a propriedade for do tipo
   **Domínio**, o método é um registro TXT no DNS; a metatag não substitui esse passo.
2. Envie **https://1way.com.br/sitemap.xml** na seção Sitemaps.
3. Use a inspeção de URL na página inicial, `/titan-core`, `/livestock` e `/asset`
   para conferir a versão publicada e solicitar indexação.

A presença da metatag não comprova que o Search Console já verificou a propriedade.
A indexação e a posição nos resultados são decisões do Google, sem prazo garantido.
