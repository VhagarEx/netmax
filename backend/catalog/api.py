import re
from datetime import date
from typing import Annotated
from urllib.parse import parse_qs, urlsplit

from django.shortcuts import get_object_or_404
from ninja import Field, NinjaAPI, Schema, Status
from pydantic import ConfigDict, field_validator

from accounts.access import admin_only
from .models import Genre, Title

api = NinjaAPI(title="Netmax")
MovieId = Annotated[int, Field(ge=1, le=2147483647)]


class GenreOut(Schema):
    id: int
    name: str


class TitleIn(Schema):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")
    name: str = Field(min_length=1, max_length=180)
    year: int = Field(strict=True, ge=1888, le=date.today().year)
    description: str = Field(min_length=1, max_length=5000)
    genre_id: int = Field(strict=True, ge=1, le=2147483647)
    poster_path: str = Field(default="", max_length=180, pattern=r"^(|/posters/[a-zA-Z0-9_-]+\.(jpg|webp|png))$")
    trailer: str = Field(default="", max_length=2048)
    imdb: str = Field(default="", max_length=2048)

    @field_validator("trailer")
    @classmethod
    def youtube_id(cls, value):
        if not value:
            return ""
        url = urlsplit(value)
        if url.scheme in ("https", "http"):
            path = url.path.rstrip("/")
            if url.hostname == "youtu.be":
                value = path.removeprefix("/")
            elif url.hostname in ("youtube.com", "www.youtube.com", "m.youtube.com"):
                if path == "/watch":
                    value = parse_qs(url.query).get("v", [""])[0]
                elif path.startswith(("/embed/", "/shorts/", "/live/")):
                    value = path.split("/", 2)[2]
        if not re.fullmatch(r"[a-zA-Z0-9_-]{11}", value):
            raise ValueError("Укажи ссылку на видео YouTube")
        return value

    @field_validator("imdb")
    @classmethod
    def imdb_id(cls, value):
        if not value:
            return ""
        url = urlsplit(value)
        if url.scheme in ("https", "http") and url.hostname in ("imdb.com", "www.imdb.com", "m.imdb.com"):
            if url.path.startswith("/title/"):
                value = url.path.split("/")[2]
        if not re.fullmatch(r"tt[0-9]{7,18}", value):
            raise ValueError("Укажи ссылку на фильм на IMDb")
        return value


class TitleOut(Schema):
    id: int
    name: str
    year: int
    genre: str = Field(alias="genre.name")
    synopsis: str = Field(alias="description")
    posterPath: str = Field(alias="poster_path")
    backdropPath: str = Field(alias="backdrop_path")
    slug: str
    rating: float | None
    minutes: int | None
    imdb: str
    trailer: str


def movies():
    return Title.objects.select_related("genre").order_by("id")


@api.get("/genres", response=list[GenreOut])
def genres(request):
    return Genre.objects.order_by("id")


@api.get("/titles", response=list[TitleOut])
def titles(request, q: str = "", genre: str = ""):
    rows = movies()
    if q.strip():
        rows = rows.filter(name__icontains=q.strip())
    if genre:
        rows = rows.filter(genre__name=genre)
    return rows


@api.get("/titles/{id}", response=TitleOut)
def detail(request, id: MovieId):
    return get_object_or_404(movies(), pk=id)


def save(movie, payload, status):
    if not Genre.objects.filter(pk=payload.genre_id).exists():
        return Status(422, {"genre_id": "Выберите существующий жанр"})
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(movie, key, value)
    movie.save()
    return Status(status, movie)


@api.post("/titles", auth=admin_only, response={201: TitleOut, 422: dict})
def create(request, payload: TitleIn):
    return save(Title(), payload, 201)


@api.put("/titles/{id}", auth=admin_only, response={200: TitleOut, 422: dict})
def update(request, id: MovieId, payload: TitleIn):
    return save(get_object_or_404(Title, pk=id), payload, 200)


@api.delete("/titles/{id}", auth=admin_only, response={204: None})
def delete(request, id: MovieId):
    get_object_or_404(Title, pk=id).delete()
    return Status(204, None)
