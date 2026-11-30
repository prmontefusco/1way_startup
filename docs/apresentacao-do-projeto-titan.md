# Titan — a plataforma de confiança da 1way

**Apresentação do projeto: Titan Core e Titan Livestock** (com as demais verticais do plano)
Posição em **30 de novembro de 2026**. Todos os números foram medidos no repositório nessa data.

> **Como ler este documento.** Cada capacidade traz uma etiqueta de maturidade:
> **[Implementado]** existe no código, com testes, validado em ambiente local com dados sintéticos ·
> **[Parcial]** existe em parte · **[Desenhado]** decisão arquitetural escrita (ADR), sem código ·
> **[Planejado]** ainda não iniciado.
> O Titan **não está em produção, não tem clientes nem dados reais**. É um protótipo técnico sólido,
> em fase de validação. Essa honestidade faz parte do produto: o Titan nunca afirma o que não consegue provar.

---

## 1. Em uma página

**O problema.** Cadeias produtivas reguladas (a carne bovina é o exemplo mais urgente) precisam provar
de onde as coisas vêm e que cumpriram regras sanitárias, ambientais e comerciais. Hoje a prova está
espalhada em planilhas, documentos, sistemas e na memória das pessoas; refazê-la para cada fornecedor
é lento, caro e, às vezes, impossível. Quem compra assume o risco de adquirir de origem irregular; quem
produz dentro da lei não consegue demonstrar e pode perder mercado.

**A solução.** O **Titan** é uma plataforma de software que registra a história de cada ativo, guarda a
origem de cada informação, aplica regras versionadas e entrega, a cada conclusão, o pacote completo:
**quais dados, de quem, quando, qual regra, qual resultado e por quê**. Esse pacote (o dossiê) pode ser
conferido por um terceiro, fora do sistema.

**A arquitetura.** Uma base comum, o **Titan Core**, que não conhece nenhum setor, e módulos por setor,
as **verticais**, construídas sobre ela. A primeira vertical é o **Titan Livestock** (pecuária). Asset,
Mining e Woods vêm depois, reaproveitando a mesma base.

**A frase que resume o produto.** *O Titan nunca afirma que algo é verdadeiro. Ele afirma: "esta decisão
foi tomada com estas evidências, aplicando esta regra, neste momento".*

**Onde estamos.** Fundador técnico único. Ideia em fevereiro de 2026, desenvolvimento desde maio. Hoje:
cerca de 82 mil linhas de código Python, 2.480 testes automatizados passando, 83 decisões arquiteturais
registradas e uma interface web com 16 telas para o Livestock. Próximo passo: validar com frigoríficos
e exportadores.

---

## 2. O problema, em detalhe

### 2.1 Decisões que precisam ser explicadas

Muitas decisões importantes (vender um lote, aceitar um fornecedor, emitir um documento) precisam ser
justificadas depois. Quando alguém pergunta *"por que foi aprovado?"*, a resposta costuma depender de
procurar em vários lugares, e nem sempre existe. Sistemas tradicionais guardam um resultado
("APROVADO") sem guardar o caminho até ele.

### 2.2 O caso da carne bovina

- O animal passa por várias propriedades; os dados de cada uma ficam em formatos diferentes.
- A comprovação é refeita **fornecedor por fornecedor**, e o fornecedor **indireto** (a fazenda que
  vendeu para a fazenda que vendeu para o frigorífico) é o ponto mais difícil.
- O custo recai nos dois lados: o frigorífico gasta tempo e assume risco; o produtor regular tem dificuldade
  para provar a regularidade.

### 2.3 Por que agora: duas datas regulatórias

| Regra | O que exige | Datas (conferidas em 30/11/2026) |
|---|---|---|
| **EUDR**, regulamento europeu contra o desmatamento | Prova de que o produto (gado bovino entre eles) não vem de área desmatada, incluindo a origem dos fornecedores | Aplicação adiada para **30/12/2026** (operadores grandes e médios) e **30/06/2027** (micro e pequenos). Havia uma revisão de simplificação prevista para 2026 que podia mudar prazos: **conferir antes de citar**. |
| **PNIB**, plano brasileiro de identificação individual de bovinos e búfalos (Portaria SDA/MAPA nº 1.331/2025) | Identificação individual do rebanho, em etapas até 2032 | Obrigatoriedade total e proibição de movimentar animais não identificados a partir de **01/01/2033** |

Fontes: [Comissão Europeia](https://trade.ec.europa.eu/access-to-markets/en/news/delay-until-december-2026-and-other-developments-implementation-eudr-regulation) ·
[EY](https://taxnews.ey.com/news/2026-0237-eu-deforestation-regulation-application-postponed-to-30-december-2026) ·
[CNA](https://cnabrasil.org.br/noticias/governo-federal-define-cronograma-para-identificacao-individual-obrigatoria-de-bovinos-e-bubalinos).

> O mercado exportador **não está em crise**: segundo as fontes do plano de negócio (ABIEC e CNN Brasil),
> o Brasil fechou 2025 com recorde de exportação de carne bovina. O argumento do Titan não é "vocês estão
> perdendo dinheiro", e sim **"há um prazo regulatório com data marcada"**.

---

## 3. A ideia central

> *"A confiança não é armazenada. Ela é demonstrada."*

O Titan **não é**: um ERP, um sistema financeiro, um emissor de nota fiscal, um sistema de RH, nem o
cadastro oficial de animais (esse papel é do governo, com o PNIB/SISBOV). O Titan trabalha **sobre**
esses sistemas.

Os princípios que orientam tudo:

1. **Evidência acima de opinião.** Cada dado carrega quem o declarou e o que o sustenta.
2. **Nada é apagado nem sobrescrito.** Uma correção cria um novo registro que aponta para o anterior.
3. **Lacuna não é acusação.** Se falta um documento, o resultado é *indeterminado*, nunca "reprovado".
4. **Toda decisão tem justificativa.** Uma decisão sem razões é recusada pelo próprio banco de dados.
5. **O tempo importa.** O sistema separa *quando algo aconteceu* de *quando se tornou conhecido*, e uma
   decisão passada não é reescrita quando chega um documento novo.
6. **Integridade não é verdade.** Provar que um dado não foi alterado depois de registrado não prova que
   ele era verdadeiro quando entrou. O Titan não vende "fraude impossível".

---

## 4. Como o Titan funciona (em seis passos)

1. **Registrar a história**: propriedades, animais, identificações, nascimentos, movimentações,
   tratamentos, documentos, abates.
2. **Guardar a origem de cada informação**: quem declarou, qual documento, qual fonte externa.
3. **Aplicar regras claras e versionadas**: de mercado, de contrato ou internas. Quando uma regra muda,
   a versão antiga continua guardada para explicar decisões passadas.
4. **Produzir uma avaliação**: atendeu, não atendeu, está incompleto, há conflito ou precisa de revisão humana.
5. **Emitir a decisão com responsabilidade**: uma avaliação técnica não vira decisão oficial sozinha;
   pode exigir revisão, aprovação de outra pessoa e autoridade válida.
6. **Gerar um dossiê verificável**: o que foi analisado, quais regras, quais evidências, quem decidiu e
   quais limites existiam; e um terceiro consegue conferir a integridade sem acessar o sistema.

### Um exemplo prático

Um boi será avaliado para três mercados: China, Estados Unidos e União Europeia. O Titan reúne a história
do animal (origem, movimentações, tratamentos, documentos) e aplica as regras de **cada mercado
separadamente**. O resultado pode ser: *elegível para a China; elegível para os Estados Unidos; não
elegível para a União Europeia porque falta determinada evidência*. E ele não mostra só a resposta:
mostra o motivo, a regra envolvida e os elementos usados.

> *Atenção ao mostrar este exemplo:* as regras reais de mercados ainda precisam ser redigidas e aprovadas
> por quem tem competência regulatória. Hoje o sistema funciona com bases normativas de teste. O exemplo
> mostra o **mecanismo**, não uma conclusão regulatória.

---

## 5. Titan Core — a base comum

### 5.1 Para que serve

O Core é o "cartório digital" da plataforma: registra dados de forma imutável, aplica regras de forma
determinística e produz decisões que se explicam sozinhas. **Ele não conhece nenhum setor**: não sabe o
que é um boi, uma peça ou uma tora; só entende entidades, fatos, evidências, regras e relações. Cada setor
traz o seu vocabulário em uma vertical. Isso foi auditado: o Core não tem vocabulário de nenhuma vertical
nem depende delas, com **uma única exceção documentada**: o ambiente de migrações do banco importa as
tabelas do Livestock porque Core e vertical compartilham a mesma história de migrações (ADR-0080).

### 5.2 O que o Core oferece

| Capacidade | Para que serve | Estado |
|---|---|---|
| **Identidade e organizações** (OIDC/Keycloak) | Vários clientes no mesmo sistema, cada um enxergando só o que é seu; papéis e permissões | [Implementado] |
| **Isolamento no banco** (PostgreSQL com segurança por linha) | Mesmo um erro de programação não vaza dados entre organizações | [Implementado] |
| **Auditoria imutável** (eventos só de acréscimo, cadeia de hashes, checkpoints e assinatura Ed25519) | Qualquer alteração posterior é detectável; ordem e autoria são confirmáveis | [Implementado] |
| **Evidências e proveniência** (assinadas por provedor substituível) | Cada fato aponta para o que o sustenta, com nível de confiança | [Implementado] |
| **Políticas, regras, avaliações e decisões explicáveis** | Regras versionadas; resultado com razões; *indeterminado* como resultado de primeira classe | [Implementado] |
| **Governança humana** | Proposta, revisão por pessoa diferente, aprovação, exceção justificada, contestação | [Implementado] |
| **Correção sem apagar** | Um erro vira um novo registro ligado ao anterior, com análise de impacto | [Implementado] |
| **Tempo correto** (quando ocorreu × quando se soube) | Reavaliar o passado com a regra vigente na época, ou com a de hoje, deixando a diferença explícita | [Implementado] |
| **Dossiê e verificação externa** | Pacote assinado com decisão, regras e evidências; verificador que roda **sem banco e sem rede**, em 8 dimensões, e API pública de verificação | [Implementado] |
| **Genealogia, não conformidades e recall** | Reconstruir de onde veio e para onde foi; abrir não conformidade; recolher lotes | [Implementado] |
| **Mensageria confiável** (outbox/inbox, RabbitMQ, quarentena, idempotência) | Integrações que não perdem nem duplicam mensagens | [Implementado] |
| **Compartilhamento por finalidade e escopo** | Mostrar a outra organização só o que foi autorizado, para um fim declarado, com registro de acesso | [Implementado] |
| **Operação offline** | Capturar em campo sem internet e sincronizar depois, com admissão segura do dispositivo | [Parcial] contratos e sincronização no servidor; não há aplicativo de campo |
| **Documentos** (MongoDB/GridFS) | Guardar anexos pesados | [Parcial] provisionado, ainda fora do domínio |
| **Telemetria e alertas** | Medições contínuas e alarmes operacionais | [Planejado] |
| **Dossiê autônomo em um único arquivo (HTML + WebAssembly)** | Verificar offline sem instalar nada | [Desenhado] ADR-0034 |
| **Provas de conhecimento zero (ZKP)** | Provar conformidade sem revelar dados sigilosos | [Desenhado] ADR-0033, **não implementado** |

### 5.3 A cadeia que o Core prova de ponta a ponta

```
autenticação → organização → evento → evidência → genealogia → regra →
avaliação → decisão → não conformidade → recall → dossiê → sincronização
```

Cada elo alimenta o seguinte, e a prova é escrita **sem vocabulário de pecuária** (lote, insumo, remessa)
de propósito: uma prova com termos de gado esconderia justamente o acoplamento que ela existe para descartar.

### 5.4 Decisão de arquitetura que protege o futuro

O Core **não ganha um "motor de confiança" separado**: o conjunto Evidência → Fato → Política → Regra →
Avaliação → Decisão → Dossiê **já é** a infraestrutura de confiança (ADR-0081). Novos produtos reaproveitam
essas peças, em vez de duplicá-las.

---

## 6. Titan Livestock — a primeira vertical (pecuária)

### 6.1 O problema que ele resolve

Frigoríficos e exportadores precisam **comprovar origem e conformidade ambiental e sanitária** de bovinos,
inclusive dos fornecedores indiretos; produtores que cumprem a lei precisam **demonstrar** isso. O Livestock
transforma os registros da cadeia em respostas verificáveis: **este animal pode ser vendido para este mercado,
e por quê?**

### 6.2 Quem usa e o que ganha

| Quem | O que o Titan responde |
|---|---|
| **Frigorífico / exportador** (cliente pagante previsto) | Posso comprar deste fornecedor? Qual a prova? Onde estão as lacunas? |
| **Produtor** | Para onde posso vender? Onde quase consigo? O que falta? |
| **Auditor / certificadora** | O dossiê é íntegro? Quem decidiu, com que autoridade e quais regras? |
| **Cooperativas e associações** (fase seguinte) | Apoiar produtores com baixa maturidade digital, com autorização granular |

### 6.3 O que o Livestock faz

| Capacidade | O que entrega | Estado |
|---|---|---|
| **Cadastro e história do animal** | Propriedades, animais, identificadores (SISBOV, brinco, RFID, tatuagem), nascimento, genealogia e reprodução, movimentações, lotes, saída do rebanho | [Implementado] |
| **Sanidade** | Medicamentos e lotes, tratamentos, prescrição veterinária, **carência** (prazo até poder vender), campanhas sanitárias, classificação sanitária versionada, cobertura e admissibilidade | [Implementado] |
| **Conformidade territorial** | Geometria da propriedade, cadastro ambiental (CAR) conferido contra **embargos do IBAMA**, **terras indígenas (FUNAI)** e **desmatamento (PRODES e DETER)**, de forma versionada e com retroatividade correta | [Implementado], com dados do serviço de geodados da 1way |
| **Elegibilidade por mercado** | Matriz de mercados (ex.: China, União Europeia, Estados Unidos), regras governadas e versionadas, requisito do frigorífico tratado como sujeito próprio, **reavaliação automática quando a regra muda** | [Implementado]; bases normativas reais ainda a redigir |
| **Transformação e recall** | Abate e transformação, rastreio de itens, balanceamento, recolhimento | [Implementado] |
| **Fornecedor externo e continuidade da origem** | Transferência de custódia entre organizações sem furar o isolamento (contraparte externa), artefatos de transferência e declaração de GTA | [Parcial] a base existe; **não há ingestão automática de GTA** nem resolução de fornecedor indireto por ela |
| **Revisão e decisão** | Fila de aprovação, revisão humana, dossiê de elegibilidade por mercado | [Implementado] |
| **Commercial Passport** | Visão do produtor: para onde posso vender, onde quase, por que não, o que falta | [Implementado], **desligado por padrão**, validado com dados sintéticos |
| **Market Supply Intelligence** | Capacidade agregada para compradores, com divulgação progressiva e proteção de privacidade | [Implementado] como protótipo com travas; **não autorizado para produção** |
| **Elegibilidade do comprador** (BuyerPolicy) | Regras próprias do comprador, compartilhamento contratual, feedback estruturado | [Implementado] fases 1 a 3 |
| **Explicação por IA** | Texto explicativo opcional, governado e que recusa quando não pode justificar | [Implementado], **desligado**; as decisões são por regras determinísticas, **não por IA** |
| **Integração com ERP** | Contrato neutro de entrada e saída; simulador do SISBOV | [Parcial] |
| **Interface web** | 16 telas: busca e detalhe do animal, tratamento, elegibilidade, mercados, lotes, revisão, Commercial Passport e governança de regras | [Parcial] em refinamento; **ainda sem validação com usuários reais** |

### 6.4 O que torna o Livestock diferente

- **Prova, não só cadastro.** Cada conclusão leva a regra, as evidências, o momento e o responsável.
- **Lacuna declarada em vez de escondida.** Além do "verde/vermelho", o Titan mostra **o mapa do que não se sabe**.
- **Tempo correto.** Uma decisão antiga não é reescrita quando chega um documento novo; o embargo
  publicado depois do fato é tratado como retroativo.
- **Regras que mudam sem apagar a história**, com reavaliação controlada.
- **Falha segura (fail-closed).** Sem base normativa, a resposta é *indeterminado*, não "conforme".
- **Verificável por terceiros**, sem depender de o sistema estar no ar.

### 6.5 O que o Livestock **não** faz (e não deve ser dito que faz)

- Não usa IA para decidir; a explicação por IA é opcional e está desligada.
- Não integra MapBiomas nem imagens de satélite próprias (as camadas vêm de bases públicas via serviço de geodados; MapBiomas é planejado).
- Não resolve ainda fornecedor indireto por GTA (próximo passo).
- Não usa provas de conhecimento zero.
- Não substitui órgãos fiscalizadores, veterinários, auditores ou certificadoras.
- Não está em produção e não tem clientes, pilotos nem receita.

---

## 7. As demais verticais do plano

| Vertical | O que é | Estado |
|---|---|---|
| **Titan Asset** (*Asset & Sustainment*) | Manutenção, peças e **contratos de sustentação** para ativos técnicos complexos: ordem de serviço, estoque e reserva de peças, aplicabilidade ("esta peça serve neste veículo, nesta configuração, nesta data"), contrato com cumprimento de nível de serviço | **Iniciada** (cerca de 12 mil linhas e 45 endpoints, sem tela própria) e **em pausa** por decisão de 29/11/2026, para focar no Livestock. Código preservado |
| **Titan Mining** | Mineração | [Planejado]; sem material no repositório |
| **Titan Woods** | Setor florestal (madeira de manejo, origem, EUDR); aparece no documento de visão como "ESG & Timber" | [Planejado] |

A segunda vertical (Asset) cumpriu um papel estratégico: **provou que o Core é reutilizável**. A decisão
ADR-0080 formaliza que novas verticais entram no mesmo repositório, consomem o mesmo Core e não dependem
umas das outras.

> O documento de visão cita ainda outras verticais de longo prazo (perícia digital, aviação e defesa,
> farmacêutica, automotiva, logística fluvial). Elas não fazem parte das cinco do plano atual.

---

## 8. Como foi construído

**Método.** Cada funcionalidade segue um ciclo escrito: *ideia → discovery → decisão → especificação →
plano → construção → verificação → aceite*. Código é consequência de uma decisão de produto, nunca o contrário.

**Decisões registradas.** 83 ADRs (registros de decisão arquitetural), por exemplo: isolamento por organização,
segurança por linha, outbox, assinatura de eventos, regras de mercado governadas, Commercial Passport.

**Qualidade.**
- **2.480 testes** Python e **199 testes** de interface passando (medidos em 30/11/2026);
- verificação de tipos, lint e verificação de migrações de banco a cada alteração;
- **auditoria adversarial** em setembro: 13 achados corrigidos (entre eles isolamento por organização em
  chaves estrangeiras, RLS explícito, assinatura Ed25519 dos elos de integridade);
- **roteiros de validação manual executáveis** (42 do Core e do Livestock, mais 45 do Asset) para demonstrar cada fluxo de ponta a ponta;
- correção de falhas **registrada com honestidade**: um teste que falhava por depender de data foi
  diagnosticado e corrigido, e o rótulo errado de "falha preexistente" foi desfeito no ledger.

**Arquitetura.** Monólito modular (um único sistema organizado em módulos): Python/FastAPI, PostgreSQL com
PostGIS, RabbitMQ, Keycloak e interface React. Escolha deliberada de simplicidade: dividir em serviços só quando houver razão.

---

## 9. Os números (medidos em 30/11/2026)

| Item | Valor |
|---|---|
| Linhas de código Python (sem testes) | ~82 mil: Core ~35 mil · Livestock ~34 mil · Asset ~12 mil |
| Operações HTTP da API | 176 (74 de leitura e 102 de escrita), das quais 45 do Asset |
| Migrações de banco | 101 arquivos |
| Decisões arquiteturais (ADRs) | 83 |
| Testes automatizados | 2.480 (Python) + 199 (interface), todos passando |
| Arquivos de teste Python | 363 |
| Telas do Livestock | 16 |
| Commits no histórico do repositório | 702 (21/07 a 30/11/2026) |
| Ritmo de commits por mês | jul 174 · ago 171 · set 260 · out 73 · nov 24 |

---

## 10. Linha do tempo

| Quando | Marco |
|---|---|
| **Fev/2026** | Início do projeto (ideia), informado pelo fundador |
| **Mai/2026** | Início do desenvolvimento, informado pelo fundador |
| **21/07/2026** | Início do histórico neste repositório: fundação do Core, plano de negócio v2.0 e decisão de colocar o PostGIS no caminho crítico (ADR-0026) |
| **25/07** | Conformidade socioambiental (embargos, terras indígenas, desmatamento) entra no plano |
| **26–27/07** | Backend do Livestock avança: genealogia, reprodução, saída do rebanho, governança de regras, matriz de mercados, exigibilidade sanitária, prescrição |
| **13/08** | Auditoria independente: portão normativo antes da elegibilidade por mercado |
| **28/08** | Conceito do Market Supply Intelligence |
| **08–09/09** | Rodada de auditoria adversarial: 13 achados corrigidos |
| **10–11/09** | Primeiros fluxos da interface; início do Titan Asset; Trust Core (ADR-0081) e conceito do Commercial Passport |
| **11/09–13/10** | Titan Asset: veículo, peças, estoque, contrato de sustentação e ordem de serviço |
| **14–16/10** | Commercial Passport: emissão e download validados em ambiente local |
| **29/11** | Decisão de foco exclusivo no Livestock; entrada guiada de busca de animal; inscrição no BNDES Garagem |
| **30/11** | Detalhe do animal e registro de tratamento na interface guiada; suíte completa verde |

> O Git deste repositório começa em 21/07/2026. O trabalho de maio a julho existe, mas não aparece neste histórico.

---

## 11. Posicionamento e modelo de negócio (hipóteses a validar)

**Posicionamento.** O Titan é uma **camada de evidência auditável** sobre cadeias reguladas, especializada na
lacuna que as soluções atuais cobrem mal: **o fornecedor indireto e a prova que um terceiro consegue conferir**.
Já existem soluções maduras de rastreabilidade e análise de risco no mercado; a relação prevista é
**complementar, não frontal**: o Titan pode ser a camada de evidência sobre dados que o cliente já tem.

**Cliente inicial.** Exportadores de médio porte com destino à União Europeia e cadeia indireta relevante;
traders e importadores europeus também carregam a responsabilidade legal e podem ser clientes.

**Modelo (a validar).** Assinatura por organização, com valor por volume de fornecedores monitorados, mais
dossiês e implantação. **Hoje não há receita.** A entrada prevista é: diagnóstico pago, depois cliente-parceiro de
desenvolvimento, depois licença.

---

## 12. Estado atual e próximos passos

**Onde estamos.** Protótipo técnico completo para o núcleo do produto, com dados sintéticos, sem clientes,
sem piloto e sem produção. Fase: **validação**.

**Próximos passos.**
1. **Sessão de usabilidade** com 3 a 5 pessoas da rotina de rebanho (hoje a interface foi conferida só por quem desenvolve).
2. **Base normativa real** de um mercado, redigida e aprovada por quem tem competência regulatória.
3. **Fornecedores indiretos e GTA**, e depois **MapBiomas** como camada territorial.
4. **Primeiro piloto** com um frigorífico ou exportador.
5. **Definir quem mantém o catálogo de medicamentos** (hoje cadastrado por API, sem tela).
6. Retomar o **Titan Asset** quando houver decisão.

---

## 13. Glossário mínimo

- **Core**: base comum da plataforma, sem vocabulário de setor.
- **Vertical**: módulo de um setor (Livestock, Asset...) construído sobre o Core.
- **Evidência**: dado ou documento que sustenta um fato.
- **Política e regra**: o que é exigido e como se avalia; têm versão.
- **Avaliação e decisão**: o resultado técnico e a conclusão oficial, que exige responsabilidade.
- **Dossiê**: pacote verificável com a decisão e tudo que a sustenta.
- **Indeterminado**: não há informação suficiente para concluir; não significa reprovado.
- **Carência**: prazo depois de um tratamento antes de o animal poder ser vendido.
- **CAR, IBAMA, FUNAI, PRODES, DETER**: bases públicas do cadastro ambiental, embargos, terras indígenas e desmatamento.
- **EUDR / PNIB / SISBOV**: regulamento europeu antidesmatamento / plano nacional de identificação de bovinos / sistema de identificação.
- **ADR**: registro de uma decisão arquitetural.

---

## Fontes no repositório

`VISION.md`, `docs/CONHECA_O_TITAN.md`, `docs/MANUAL_DO_USUARIO_E_INTEGRADOR.md`, `docs/integration/10_PROVA_COMPLETA_DO_CORE.md`,
`docs/product/CAPABILITY_MAP.md`, `docs/strategy/BNDES_GARAGEM_2026_INSCRICAO.md`, `BUSINESS_PLAN_LIVESTOCK.md`,
`docs/adr/` (0026, 0033, 0034, 0080, 0081), `docs/asset/01_PRODUCT_VISION.md`, `docs/CHECKLIST_DE_IMPLEMENTACAO.md`.
