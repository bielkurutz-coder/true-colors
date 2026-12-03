/* Caminhos relativos ao index.html. Durações em segundos. */
window.ALBUM_DATA = {
  title: "True Colors",
  subtitle: "",
  images: {
    logo: "assets/img/logo-true-colors.webp",
    cover: "assets/img/cover-front.jpg",
    disc: "assets/img/disc-label.jpg",
    pageBackground: "assets/img/page-paper.svg"
  },
  polaroid: {
    photo: "assets/img/polaroid-01.svg",
    extraPhotos: ["assets/img/polaroid-02.svg"],
    photoAlt: "Espaço reservado para a primeira Polaroid",
    notes: ["True Colors"]
  },
  tracks: [],
  bonusTrack: null,
  credits: [],
  photos: [
    { id: "photo-01", file: "assets/img/photo-01.svg", alt: "Espaço reservado para a foto 01 do encarte", caption: "" },
    { id: "photo-02", file: "assets/img/photo-02.svg", alt: "Espaço reservado para a foto 02 do encarte", caption: "" }
  ],
  booklet: {
    pages: [
      { type: "tracklist", eyebrow: "O DISCO", title: "Faixa por faixa" },
      { type: "photos", eyebrow: "FOTOGRAFIAS", title: "Entre instantes", photoIds: ["photo-01", "photo-02"] }
    ],
    bonusPage: { eyebrow: "LADO B", title: "Faixa surpresa" }
  }
};
