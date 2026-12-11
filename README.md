# App IP Imbituba 2026

Aplicativo web progressivo (PWA) para celular da Igreja Presbiteriana de Imbituba.

## Hospedagem

Este app está hospedado no GitHub Pages.

Para ativar o GitHub Pages:
1. Vá em Settings > Pages
2. Selecione a branch `main` e pasta `/` (root)
3. Salve

A URL será: https://emersonbaran-dev.github.io/ip-imbituba-app/

## Senha de Membros

A senha de 4 dígitos para acesso à área de membros (lista de membresia) está definida no arquivo `data.js`:

```js
const MEMBER_PIN = "1234";
```

Para alterar a senha, edite este valor, faça commit e push. A alteração entra em vigor imediatamente após o deploy.

## Avisos do Pastor

Edite o array `pastorAnnouncements` no arquivo `data.js` para adicionar ou atualizar avisos.

## Bíblia

Devido a direitos autorais, a versão Almeida Revista e Atualizada (ARA) não pode ser hospedada diretamente. O app usa a Almeida 1911 (domínio público) via API pública Midvash para leitura de capítulos. Para a ARA completa, recomenda-se o uso do aplicativo YouVersion ou similar.

## Instalação no Celular

- Android: Abra no Chrome > Menu > Adicionar à tela inicial
- iOS: Abra no Safari > Compartilhar > Adicionar à Tela de Início

O app funciona offline para as seções do anuário (exceto carregamento dinâmico da Bíblia).
