# Receitas da Vovó

O caderno de receitas da vovó em forma de livrinho (PWA). Dá para folhear arrastando a página, como num livro. Funciona sem internet depois de instalado.

## Testar no computador

```sh
python3 -m http.server 8931
```

Depois abra http://localhost:8931.

## Publicar e instalar como app (PWA / WebAPK)

1. Crie um repositório e envie esta pasta (pode ignorar `.impeccable/`).
2. No GitHub, vá em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Abra o link `https://<usuário>.github.io/<repositório>/` no celular.
   - **Android (Chrome):** menu ⋮ → **Instalar app**. O Chrome cria o WebAPK automaticamente; não é preciso gerar nem assinar um APK à parte.
   - **iPhone (Safari):** Compartilhar → **Adicionar à Tela de Início**.

Na primeira instalação, o app baixa cerca de 3 MB, incluindo todas as fotos do caderno. Depois disso,
qualquer receita pode ser aberta sem internet. Para o botão de instalar aparecer, a página precisa estar
em HTTPS (o GitHub Pages já oferece isso) e não pode ser aberta diretamente como arquivo (`file://`).

## Mudar uma receita do caderno

As receitas ficam em `js/receitas.js`. Depois de mudar arquivos que devem chegar aos celulares, aumente
a versão em `sw.js` (`livro-v22` → `livro-v23`) para o app baixar a atualização.

## Receitas novas

O botão "Escrever receita nova", no fim do índice, guarda a receita **só no celular de quem escreveu**.
Para uma receita aparecer para a família toda, ela precisa ser colocada em `js/receitas.js`.

## Letra

O botão **letra**, na barra de baixo, aumenta ou diminui o texto (8 tamanhos) e troca a letra do
livro por uma letra mais fácil de ler. A escolha fica guardada no celular.

## Desenhos

Os desenhos são feitos em código (SVG) no arquivo `js/desenhos.js`. A cenoura, o chocolatinho, o cupcake
e os cookies foram redesenhados a partir dos desenhos à mão da Gabi.

## Foto de quem deu a receita

Coloque a ilustração da pessoa recortada, com fundo transparente, em `img/pessoas/` (formato `.webp`, uns 440px de altura) e registre o nome em `PESSOAS`,
no começo de `js/receitas.js`, por exemplo `isabel: 'img/pessoas/isabel.webp'`. Ela aparece de pé ao lado
do desenho da comida, no topo de todas as receitas dela, e também na busca.

Se o nome da pessoa está no título da receita (como em "brigadeirão da tati") e não em "da Fulana",
coloque `pessoa: 'tati'` na receita, em `js/receitas.js`.
