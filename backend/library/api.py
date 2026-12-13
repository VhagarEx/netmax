from django.shortcuts import get_object_or_404
from ninja import Field, Router, Schema, Status
from ninja.security import django_auth
from pydantic import ConfigDict

from accounts.access import admin_only
from catalog.api import MovieId, TitleOut, movies
from .models import WatchlistEntry

router = Router(auth=django_auth)


class Add(Schema):
    model_config = ConfigDict(extra="forbid")
    title_id: MovieId
    status: WatchlistEntry.Status = WatchlistEntry.Status.PLANNED


class Change(Schema):
    status: WatchlistEntry.Status


class Entry(Schema):
    id: int
    title: TitleOut
    status: WatchlistEntry.Status
    owner: str = Field(alias="user.username")


def entries():
    return WatchlistEntry.objects.select_related("title__genre", "user")


def own(request, id):
    return get_object_or_404(entries(), pk=id, user=request.user)


@router.get("", response=list[Entry])
def mine(request):
    return entries().filter(user=request.user)


@router.post("", response={201: Entry, 409: dict})
def add(request, payload: Add):
    title = get_object_or_404(movies(), pk=payload.title_id)
    entry, created = WatchlistEntry.objects.get_or_create(
        user=request.user, title=title, defaults={"status": payload.status}
    )
    if not created:
        return Status(409, {"detail": "Уже в списке"})
    return Status(201, entry)


@router.get("/all", auth=admin_only, response=list[Entry])
def all_entries(request):
    return entries()


def update(entry, payload):
    entry.status = payload.status
    entry.save(update_fields=["status"])
    return entry


@router.patch("/all/{id}", auth=admin_only, response=Entry)
def moderate(request, id: MovieId, payload: Change):
    return update(get_object_or_404(entries(), pk=id), payload)


@router.get("/{id}", response=Entry)
def item(request, id: MovieId):
    return own(request, id)


@router.patch("/{id}", response=Entry)
def change(request, id: MovieId, payload: Change):
    return update(own(request, id), payload)


@router.delete("/{id}", response={204: None})
def remove(request, id: MovieId):
    own(request, id).delete()
    return Status(204, None)
