# Alpha Log Transportes — Landing Page

Landing page comercial para a transportadora fictícia **Alpha Log Transportes**, construída como teste técnico de web design.

O objetivo da página não é institucional: é **gerar solicitações de cotação (leads qualificados)** de embarcadores e empresas que precisam contratar transporte rodoviário.

**Referência de layout:** https://www.loggi.com/enviar-agora/

---

## Stack

HTML5 + CSS3 + JavaScript puro (vanilla). Sem framework, sem build, sem dependências de pacote.

A escolha foi proposital: a página precisa ser leve, carregar rápido e rodar em qualquer hospedagem estática (GitHub Pages, Vercel, Netlify, cPanel).

## Estrutura

```
.
├── index.html
├── assets/
│   ├── css/style.css
│   └── js/main.js
└── README.md
```

## Seções entregues

| # | Seção | Conteúdo |
|---|-------|----------|
| 1 | Primeira dobra | Título, subtítulo, botão de WhatsApp e formulário de cotação |
| 2 | Faixa de destaques | 4 provas rápidas de confiança |
| 3 | Serviços | 6 serviços (mínimo exigido: 4) |
| 4 | Por que escolher a Alpha Log? | 6 diferenciais (mínimo exigido: 4) |
| 5 | Regiões atendidas | Mapa do Brasil em SVG, origens principais e cobertura por região |
| 6 | Prova operacional | 4 números com contador animado |
| 7 | Frota e perfil de carga | Veículos, tipos de carga e restrições operacionais |
| 8 | FAQ | 6 perguntas frequentes (mínimo exigido: 4) |
| 9 | CTA final | Chamada para solicitar cotação |
| 10 | Rodapé | Contato comercial e navegação |

## Formulário de cotação

Campos: **nome, empresa, telefone, origem, destino, tipo de carga e mensagem.**

Como não há backend neste teste, o envio é tratado no front-end:

1. validação campo a campo, com mensagem de erro específica e foco no primeiro campo inválido;
2. máscara automática de telefone `(00) 00000-0000`;
3. ao enviar, os dados são formatados em uma mensagem estruturada e abertos direto na conversa do WhatsApp do comercial.

Isso mantém o lead qualificado e chegando ao time em segundos — coerente com a promessa de "retorno em até 2 horas úteis" do briefing.

Para plugar um backend depois, basta substituir o `window.open(...)` no `submit` por um `fetch()` para o endpoint desejado.

## Trocar o número do WhatsApp

Um único ponto de alteração, em `assets/js/main.js`:

```js
var WHATSAPP = '5511987654321'; // formato internacional, somente dígitos
```

Todos os botões de WhatsApp da página (header, hero, serviços, CTA final, rodapé e botão flutuante) são montados a partir dessa constante.

## Decisões técnicas

- **Responsividade** em 4 breakpoints (1080px, 900px, 640px, 400px), com menu hambúrguer e formulário em coluna única no mobile.
- **Performance:** zero bibliotecas externas, imagens locais comprimidas, `loading="lazy"` abaixo da dobra, `preload` + `fetchpriority="high"` apenas na imagem da primeira dobra e `preconnect` para as fontes.
- **Acessibilidade:** HTML semântico, `skip link`, labels reais em todos os campos, `aria-invalid` na validação, estados de foco visíveis e FAQ em `<details>/<summary>` (navegável por teclado).
- **Movimento:** animações de entrada e contadores respeitam `prefers-reduced-motion`.
- **Mapa de regiões:** desenhado em SVG inline em vez de imagem — escala sem perder nitidez e não pesa no carregamento.

## Imagens

Fotos de banco de imagens gratuito ([Pexels](https://www.pexels.com), licença de uso livre), otimizadas e servidas localmente em `assets/img/` — a página não depende de CDN externa e funciona offline.

| Arquivo | Origem |
|---|---|
| `hero-caminhao.jpg` | pexels.com/photo/12418932 |
| `caminhao-estrada.jpg` | pexels.com/photo/12261472 |
| `armazem-paletizado.jpg` | pexels.com/photo/4481327 |
| `cta-rodovia.jpg` | pexels.com/photo/9754798 |

Peso total das imagens: ~440 KB.

## Observação

Alpha Log Transportes é uma **empresa fictícia**. Nome, números, contatos e CNPJ são ilustrativos e existem apenas para fins deste teste.
