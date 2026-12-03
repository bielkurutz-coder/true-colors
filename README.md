# True Colors

Álbum interativo sobre a água. Toque na capa para abrir o estojo, gire o CD, retire o encarte ou toque na logo para revelar as Polaroids. O disco percorre as faixas com áudio na ordem do encarte. Toque em uma capa para começar por aquela faixa.

## Rodar localmente

Na raiz deste repositório, execute `python3 -m http.server 8000` e abra `http://localhost:8000`. O navegador lê o HTML, o CSS, os scripts e os recursos locais diretamente. A publicação usa GitHub Pages, opção **Deploy from a branch**, branch **main**, pasta **/ (root)**. O arquivo `.nojekyll` acompanha o site.

## Adicionar música

Guarde cada MP3 em `assets/audio/` e a capa em `assets/img/covers/`. Em `js/data.js`, preencha os campos `artist`, `cover`, `file` e `durationHint` (segundos) na entrada correspondente de `tracks`. A posição na lista determina a numeração. Faixas que aguardam o áudio aparecem no encarte e são puladas na reprodução.

O encarte agrupa três faixas por página (`perPage`). A página de fotos e a página da fita ficam guardadas com `enabled: false`. A Polaroid da logo é independente. Para reativar a fita, configure também `bonusTrack`.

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
