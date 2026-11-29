# Galeria de Posts e Reels

## Escopo
Alterar somente a galeria do perfil **Eduardo Rojas Tech — Tecnologia e serviços digitais**, dentro de `/social-media`. Demais marcas, TikTok, produção com IA e demais páginas permanecem inalterados.

## Implementação
- Criar uma estrutura tipada de publicações com `id`, `type`, `image`, `instagramUrl` e `title`, derivada dos conteúdos reais já cadastrados.
- Adicionar filtro reutilizável: **Posts** reúne posts estáticos e carrosséis; **Reels** reúne apenas vídeos dessa categoria.
- Criar uma galeria com switch Posts/Reels, grade de 3 colunas no desktop e 2 no tablet e celular.
- Usar proporção 4:5 em Posts e 9:16 em Reels, com imagens sem distorção, zoom discreto e sobreposição no hover.
- Fazer cada card abrir seu link real do Instagram em nova aba; não usar lightbox nem reprodução de vídeo.
- Exibir ícone de reprodução somente nos Reels e transição suave ao trocar de categoria.

## Validação
- Testar classificação, quantidade e URLs reais das seis publicações atuais desse perfil.
- Conferir no preview os dois estados do switch, abertura dos links, ausência de player e layout em desktop e celular.
- Executar os testes existentes, verificar o build e registrar a atualização no roadmap.
