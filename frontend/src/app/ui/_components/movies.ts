import type { Movie } from "@/features/catalog/media";
import interstellar from "../_assets/interstellar.jpg";
import interstellarWide from "../_assets/interstellar-wide.jpg";
import batman from "../_assets/batman.jpg";
import batmanWide from "../_assets/batman-wide.jpg";
import budapest from "../_assets/budapest.jpg";
import budapestWide from "../_assets/budapest-wide.jpg";
import blade from "../_assets/blade.jpg";
import bladeWide from "../_assets/blade-wide.jpg";
import oppenheimer from "../_assets/oppenheimer.jpg";
import oppenheimerWide from "../_assets/oppenheimer-wide.jpg";
import dune from "../_assets/dune.jpg";
import duneWide from "../_assets/dune-wide.jpg";

export type Example = Movie & {
  synopsis: string;
  imdb: string;
  trailer?: string;
};
export const movies: Example[] = [
  {
    id: 1,
    posterPath: interstellar.src,
    backdropPath: interstellarWide.src,
    name: "Интерстеллар",
    genre: "Фантастика",
    year: 2014,
    minutes: 169,
    rating: 8.7,
    imdb: "tt0816692",
    trailer: "zSWdZVtXT7E",
    synopsis:
      "Пока Земля становится непригодной для жизни, бывший пилот Купер отправляется на поиски нового дома для человечества.",
  },
  {
    id: 2,
    posterPath: batman.src,
    backdropPath: batmanWide.src,
    name: "Бэтмен",
    genre: "Детектив",
    year: 2022,
    minutes: 177,
    rating: 7.8,
    imdb: "tt1877830",
    trailer: "mqqft2x_Aa4",
    synopsis:
      "Загадочник оставляет улики на местах преступлений. Расследование ведёт Бэтмена к тайнам самых влиятельных семей Готэма.",
  },
  {
    id: 3,
    posterPath: budapest.src,
    backdropPath: budapestWide.src,
    name: "Отель «Гранд Будапешт»",
    genre: "Комедия",
    year: 2014,
    minutes: 100,
    rating: 8.1,
    imdb: "tt2278388",
    synopsis:
      "Консьерж Густав и его юный помощник Зеро оказываются в центре спора о наследстве и пропаже бесценной картины.",
  },
  {
    id: 4,
    posterPath: blade.src,
    backdropPath: bladeWide.src,
    name: "Бегущий по лезвию 2049",
    genre: "Фантастика",
    year: 2017,
    minutes: 164,
    rating: 8,
    imdb: "tt1856101",
    synopsis:
      "Офицер Кей находит следы давней тайны и отправляется на поиски Рика Декарда, исчезнувшего тридцать лет назад.",
  },
  {
    id: 5,
    posterPath: oppenheimer.src,
    backdropPath: oppenheimerWide.src,
    name: "Оппенгеймер",
    genre: "Драма",
    year: 2023,
    minutes: 181,
    rating: 8.2,
    imdb: "tt15398776",
    synopsis:
      "Физик Роберт Оппенгеймер возглавляет секретный проект в Лос-Аламосе. Спустя годы ему придётся отстаивать собственную репутацию.",
  },
  {
    id: 6,
    posterPath: dune.src,
    backdropPath: duneWide.src,
    name: "Дюна: Часть вторая",
    genre: "Фантастика",
    year: 2024,
    minutes: 166,
    rating: 8.4,
    imdb: "tt15239678",
    trailer: "U2Qp5pL3ovA",
    synopsis:
      "Пол Атрейдес объединяется с Чани и фременами, чтобы отомстить за гибель своей семьи.",
  },
];
