# True Colors

Álbum interativo sobre a água. Toque na capa para abrir o estojo, gire o CD, retire o encarte ou toque na logo para revelar as Polaroids. A edição inicial vem sem músicas. Nesse estado, tocar no CD liga e desliga o giro de demonstração.

## Rodar localmente

Na raiz deste repositório, execute `python3 -m http.server 8000` e abra `http://localhost:8000`. O navegador lê o HTML, o CSS, os scripts e os recursos locais diretamente. A publicação usa GitHub Pages, opção **Deploy from a branch**, branch **main**, pasta **/ (root)**. O arquivo `.nojekyll` acompanha o site.

## Adicionar música

Coloque o MP3 em `assets/audio/`. Em `js/data.js`, adicione um objeto a `tracks` para cada faixa, na ordem desejada. Exemplo de entrada:

```js
{ id: "track-01", title: "Título", artist: "Artista", file: "assets/audio/01-titulo.mp3", durationHint: 210, description: "" }
```

A duração é em segundos. A lista do encarte é preenchida automaticamente. Para ativar a fita final, substitua `bonusTrack: null` por um objeto no mesmo formato, com um ID próprio. O disco inclui a faixa bônus uma vez ao fim da fila. Para criar páginas de comentários, acrescente em `booklet.pages` uma entrada com `type: "tracks"`, `eyebrow`, `title` e `trackIds`.

## Artes

A logo, a capa e a estampa do disco estão em `assets/img/`. A capa é compartilhada pela tampa e pelo livreto. A textura de água tem movimento em CSS e fica estática quando o sistema pede movimento reduzido.

| Arte provisória | Arquivo em assets/img | Medida |
|---|---|---|
| Papel | page-paper.svg | 1254 × 1254 |
| Fita cassete | cassette.svg | 936 × 624 |
| Polaroids | polaroid-01.svg e polaroid-02.svg | 900 × 900 cada |
| Fotos do encarte | photo-01.svg e photo-02.svg | 500 × 600 cada |
| Ícone da aba | favicon.svg | 64 × 64 |

Ao trocar formatos, ajuste os caminhos em `js/data.js`, o preload da capa e as referências da fita e do favicon em `index.html`. A fonte Caveat é distribuída com a licença incluída em `assets/fonts/`.
