# Busca no cabeçalho e catálogo público — 13/12/2026

Projeto: Aqui Guaíra | Repositório: Raidosystem/Aqui-Guaira.

Base desta entrega: `416a6e83978cba5d66173d56be18c7800900b29c`, preservando promoções, painel de mercados, D&D e a correção dos botões de navegação. A branch antiga de integração e suas alterações de segurança não foram mescladas. O usuário autorizou commit, push para main e publicação automática no projeto Vercel `prj_rmgsbHY7DxJOhJeK7neukBb370iy`, equipe `team_dnmuHkJ2MWu49wRYLR4BMqte`, domínio `aquiguaira.com.br`.

## Alteração

- A lupa do cabeçalho abre o formulário completo, com nome e bairro. A busca grande sai da inicial, preservando as larguras das colunas e os seis atalhos aprovados.
- A consulta pública do guia fica em `company-catalog.ts`, seleciona somente os campos necessários e exige ficha ativa/aprovada. Não consulta contatos, proprietário, CNPJ ou dados dos responsáveis. A projeção não depende de `telefone_publico`, ausente no schema oficial observado. Não existe fallback para `SELECT *`.
- O helper de login legado, Auth, sessões, cliente Supabase, detalhes com contatos, favoritos, promoções, permissões, schema, dependências e configuração de deploy não foram alterados nesta entrega. O guia conserva a busca na URL, reseta o bairro quando a lupa pede toda a cidade e distingue indisponibilidade de ausência de resultados.

## PROVADO antes do push

- Instalação com `npm ci --legacy-peer-deps`, sem alterar lockfiles. Build oficial do projeto e lint dos cinco arquivos TS/TSX afetados passaram. Versões: Vite 5.4.19, React 18.3.1, Router 6.30.1, Supabase JS 2.79.0. O build mantém os avisos de tamanho de chunks, importação compartilhada e Browserslist antigo; pacotes não foram atualizados.
- Artefato compilado servido apenas em loopback `127.0.0.1:5178`, usando o Supabase oficial permitido `kdyjebtzuniisxecaslm`, com chave pública conferida, sem registrar seu valor.
- Desktop 1440 × 900: Enter na lupa, busca `all` + Centro e Enter no campo abriram o guia e a ficha pública ALL-IMPORT apareceu como resultado. Não houve clique na ficha ou em favoritos.
- Viewport móvel 390 × 844: recarregar manteve os parâmetros e a empresa; escolher Campos Elíseos pela lupa exibiu nenhum resultado; voltar a “Em toda a cidade” restaurou a empresa e removeu o bairro da URL. Largura do documento = viewport, sem rolagem horizontal.
- Menu Mais aberto e fechado por teclado contém Mural, Ocorrências, Pets e Adoção, Achados e Perdidos, Farmácia de Plantão, Sua Empresa e Sobre Guaíra. Os seis atalhos aparecem na inicial.
- Nenhum diff em Auth, cliente Supabase, Sua Empresa, SQL, promoções, package.json, lockfiles ou vercel.json.

## Contratos e limites

**CONTRATOS EXTERNOS TESTADOS / CONTRATOS REAIS EXECUTADOS:** leituras públicas do catálogo no Supabase oficial, consumidas pela compilação no navegador. O registro anterior da investigação comprovou HTTP 400 / `42703` para a projeção com `telefone_publico` e HTTP 200 para os campos de catálogo. Esta integração repetiu o consumo real pela nova função pública, separada do login da main.

**MOCKS USADOS:** nenhum nos testes de resultados, bairros e recarga.

**GAPS NÃO PROVADOS:** teste físico no iPhone, indisponibilidade/repetição por interface, login, gravações de favoritos, Auth, replay, permissões administrativas e isolamento/integridade dos PDFs. O navegador registrou duas mensagens de erro do helper de favoritos durante a leitura anônima; esse helper foi preservado da main e não foi corrigido ou validado nesta frente. Não confundir a omissão de campos no catálogo com prova de bloqueio desses campos em outras consultas do servidor. O Real Contract Gate de segurança permanece **BLOCKED** e separado desta publicação de interface.

## Publicação e retorno

Antes do push, a main remota e o deployment de produção apontavam para a base acima. Deployment anterior confirmado READY: `dpl_3Wm5USjkkACa9Dai1x95tZeYUD4F`, URL `https://aqui-guaira-cyrdxalm0-radiosystem.vercel.app`. A integração Git da Vercel foi conferida: mesmo repositório, branch de produção `main` e atribuição automática de domínio ativa. Não criar outro projeto nem executar SQL para esta entrega.

Após o push, conferir o SHA e o estado do novo deployment e os resultados no domínio oficial. Uma recuperação de interface pode usar o deployment anterior; não exige remoção ou restauração de dados. Não executar exclusões, migrations ou mudanças de Auth como efeito de um retorno de frontend.

## Ajuste observado após a primeira publicação

O commit `22d88b1` foi enviado para main e gerou automaticamente o deployment READY `dpl_ESgbnjQ2UpLbxMnSZLAKEe8UNHuU`, com o domínio oficial atribuído. A busca publicada encontrou ALL-IMPORT com `all` e Centro. Em uma sessão de interface sintética preexistente, o nome longo da conta deslocou o botão do menu até x=426 px num viewport de 390 px. A correção limita o botão da conta ao ícone em telas até 560 px; o nome permanece no menu da conta. Não houve novo login, logout ou alteração de sessão. Este ajuste é somente CSS e será validado no mesmo estado de interface antes de encerrar a publicação.

**PROVADO em fixture local de layout:** com o CSS compilado e uma conta fictícia de nome longo, o botão do menu terminou em x=297 dentro do cabeçalho até x=308 no viewport de 320 px; em 390 px terminou em x=367 dentro do cabeçalho até x=378. O texto da conta ficou oculto nos dois tamanhos. A fixture foi criada apenas em `dist`, ignorado pelo Git, sem JavaScript, Auth ou dados reais; não será publicada. As primeiras medições retornaram viewport 1280 e não foram aceitas como prova móvel; a conferência foi refeita em uma aba de fixture que retornou as dimensões solicitadas. Build passou novamente. Esta fixture comprova layout, não autenticação; a conferência final usa a sessão de interface preexistente do site publicado.
