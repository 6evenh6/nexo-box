# NexoBox | Soluções Tecnológicas

Site institucional da NexoBox, com foco em automação comercial, soluções digitais e serviços complementares de impressão 3D.

## Estrutura

```text
README.md
dist/
  index.html
  style.css
  app.js
  assets/
    hero.png
    identidade-nexobox.png
    impressao-3d.png
```

O site usa HTML, CSS e JavaScript puro. Não requer instalação de dependências, backend, banco de dados ou etapa de compilação. O formulário prepara a mensagem de orçamento e abre o WhatsApp Business, sem armazenar os dados em um servidor da NexoBox.

## Executar localmente

Abra `dist/index.html` diretamente no navegador ou, na raiz do projeto, execute:

```sh
python -m http.server 8080 --directory dist
```

Acesse `http://localhost:8080`.

## Versionar no GitHub

Após extrair o ZIP, crie um repositório privado vazio na sua conta do GitHub (exemplo: `nexobox-site`). Na pasta extraída, execute:

```sh
git init
git add .
git commit -m "Initial NexoBox website"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/nexobox-site.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu nome de usuário ou organização.

## Publicar no Cloudflare Pages

1. Entre no painel Cloudflare e acesse Workers & Pages.
2. Crie um projeto Pages importando seu repositório GitHub.
3. Selecione a branch de produção `main`.
4. Use as configurações abaixo:

| Configuração | Valor |
|---|---|
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `dist` |
| Root directory | Raiz do repositório |

5. Realize o deploy. A Cloudflare fornecerá um endereço `pages.dev`.
6. Após registrar um domínio próprio, configure-o em Custom domains e siga as instruções de DNS da Cloudflare.

Depois de conectado, novos pushes na branch de produção atualizam o site.

## Personalizar

- Conteúdo e serviços: `dist/index.html`.
- Estilos e layout responsivo: `dist/style.css`.
- WhatsApp: `dist/app.js`, variável `whatsappNumber` (código do país, DDD e número sem símbolos). Atualize também o link direto e a exibição do número em `dist/index.html` caso o contato mude.
- Imagens: `dist/assets/`.

**Antes de publicar para clientes:** teste em celular e desktop, confirme os links e o envio de orçamento no WhatsApp, revise os textos e o domínio efetivamente registrado. As imagens e exemplos de projeto são ilustrativos; não representam clientes ou resultados garantidos.
