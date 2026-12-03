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
  tracks: [
    {"id":"track-01","title":"we fell in love in october","artist":"girl in red","cover":"assets/img/covers/01.jpg","file":"assets/audio/01.mp3","durationHint":184},
    {"id":"track-02","title":"Out Of My League"},
    {"id":"track-03","title":"Sleep On The Floor"},
    {"id":"track-04","title":"I Feel It Coming","artist":"The Weeknd feat. Daft Punk","cover":"assets/img/covers/04.jpg","file":"assets/audio/04.mp3","durationHint":269},
    {"id":"track-05","title":"Eight Days a Week","artist":"The Beatles","cover":"assets/img/covers/05.jpg","file":"assets/audio/05.mp3","durationHint":164},
    {"id":"track-06","title":"I Want To Know What Love Is"},
    {"id":"track-07","title":"Oh My Love","artist":"John Lennon","cover":"assets/img/covers/07.jpg","file":"assets/audio/07.mp3","durationHint":168},
    {"id":"track-08","title":"Daylight","artist":"Taylor Swift","cover":"assets/img/covers/08.jpg","file":"assets/audio/08.mp3","durationHint":293},
    {"id":"track-09","title":"Everywhere"},
    {"id":"track-10","title":"There She Goes"},
    {"id":"track-11","title":"Friday I'm In Love"},
    {"id":"track-12","title":"NIGHTS LIKE THIS"},
    {"id":"track-13","title":"Anjos"},
    {"id":"track-14","title":"Let Your Love Flow","artist":"The Bellamy Brothers","cover":"assets/img/covers/14.jpg","file":"assets/audio/14.mp3","durationHint":197},
    {"id":"track-15","title":"You're So Vain"},
    {"id":"track-16","title":"Treehouse"},
    {"id":"track-17","title":"Run Away With Me"},
    {"id":"track-18","title":"Crazy For You"}
  ],
  bonusTrack: null,
  credits: [],
  photos: [
    { id: "photo-01", file: "assets/img/photo-01.svg", alt: "Espaço reservado para a foto 01 do encarte", caption: "" },
    { id: "photo-02", file: "assets/img/photo-02.svg", alt: "Espaço reservado para a foto 02 do encarte", caption: "" }
  ],
  booklet: {
    pages: [
      { type: "shelf", perPage: 3 },
      { type: "photos", enabled: false, eyebrow: "FOTOGRAFIAS", title: "Entre instantes", photoIds: ["photo-01", "photo-02"] }
    ],
    bonusPage: { enabled: false, eyebrow: "LADO B", title: "Faixa surpresa" }
  }
};
