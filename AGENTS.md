# Regras de desenvolvimento

## Código

- Não escreva comentários no código. Deixe a intenção clara nos nomes de variáveis, funções e arquivos, e em funções pequenas.
- Explique o motivo de uma decisão na mensagem do commit ou no pull request.
- Não use comentários para desativar regras do lint ou do TypeScript. Corrija o código. Só mantenha um se for indispensável para o projeto funcionar.

## Frontend (design)

Quando o desenvolvimento envolver front-end ou design de interface:

- Crie componentes reutilizáveis sempre que houver um padrão compartilhado. Use styled-components nos componentes, layouts e estilos globais.
- Centralize a paleta, a tipografia e os breakpoints no arquivo de tema. Consuma esses valores pelo ThemeProvider.
- Mantenha o código legível e tipado. Separe apresentação, regras de negócio e acesso a dados, e reaproveite a lógica existente.
- Nenhum arquivo de front-end deve passar de 300 linhas. Se passar, melhore a componentização do React: divida a tela em componentes menores e extraia hooks, estilos, tipos e funções auxiliares para arquivos próprios, separando por responsabilidade.
- Prepare os fluxos para integrar uma API. Defina contratos tipados e acesse a fonte dos dados pela camada de serviços.
- Use TanStack React Query para consultas e mutações. Considere os estados de carregamento, sucesso, vazio e erro conforme o fluxo.
- Guarde todos os dados mockados como objetos JSON em arquivos organizados por domínio na pasta src/mock. Carregue esses arquivos na camada de serviços.

### Interface e legibilidade

- Não use efeitos de hover. Mantenha as ações identificáveis em repouso e o foco do teclado visível.
- Não use sublinhado em textos, links ou botões. Identifique as ações pela cor, pelo formato ou pelo contexto.
- Defina no tema uma escala tipográfica legível e consistente. Aplique-a também a rótulos, tabelas e textos auxiliares, inclusive no celular.
- Desenhe as telas a partir da identidade visual do projeto e das tarefas do público. Evite padrões genéricos associados a interfaces geradas por IA, como cartões e elementos decorativos sem função.
- Remova o outline padrão de inputs, botões e selects. Use bordas ou sombras do tema para indicar foco quando necessário.
- Não use borda de destaque lateral (border-left/border-right grossa e colorida) em itens de menu, alertas, cards ou links ativos. Indique o estado ativo por cor de fundo, cor ou peso do texto, ou ícone.
- Inputs, selects e textareas mantêm o mesmo tamanho de fonte em repouso e em foco. Nunca deixe o texto pequeno e aumente ao clicar; defina o tamanho do tema (mínimo 1rem) em todos os estados.
- O texto digitado em inputs não é em negrito por padrão (font-weight normal). Negrito fica para rótulos e títulos.
- Ações destrutivas, irreversíveis ou que encerram a sessão (sair da conta, excluir, cancelar, descartar alterações, confirmar envio) exigem modal de confirmação antes de executar. Avalie cada ação do fluxo e aplique a confirmação onde houver risco.

## Backend

- Nenhum arquivo de backend deve passar de 400 linhas. Se passar, divida por responsabilidade (por exemplo: controller, service, repository, validações e tipos).
- Exceções ao limite: migrations, testes e código gerado automaticamente.

## Testes

- Crie testes com Vitest para regras de negócio, validações, permissões e correções de bugs. Em telas, use Testing Library.
- Deixe o teste ao lado do arquivo testado, com o final `.test.ts` ou `.test.tsx`.
- Teste o comportamento que o usuário percebe. Não teste estilo nem detalhes internos.
- Se um teste falhar, não o altere só para passar. Corrija a causa ou explique por que a regra mudou.
- Antes de concluir, rode `yarn typecheck` e `yarn test`.

## Commits

- Mensagens em inglês, curtas e diretas.
- Prefixo sem parênteses: `feat: ...`, `fix: ...`, `docs: ...` — nunca `feat(scope): ...`.
- Nunca adicione o Claude como coautor ou contribuidor: sem linha `Co-Authored-By: Claude ...` nem "Generated with Claude Code" em commits e pull requests.
