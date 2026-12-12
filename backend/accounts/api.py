from django import forms
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UsernameField
from django.contrib.auth.models import User
from django.contrib.auth.validators import UnicodeUsernameValidator
from django.db import IntegrityError, transaction
from django.middleware.csrf import get_token
from ninja import Router, Schema, Status
from ninja.errors import HttpError
from ninja.security import django_auth
from ninja.utils import check_csrf
from pydantic import ConfigDict

from .access import admin_only

router = Router()


def public_csrf(request):
    if check_csrf(request):
        raise HttpError(403, "Обновите страницу")
    return True


class Credentials(Schema):
    model_config = ConfigDict(extra="forbid")
    username: str
    password: str


class Registration(Credentials):
    lastName: str
    givenNames: str
    email: str
    passwordConfirmation: str


class RegistrationForm(forms.Form):
    lastName = forms.CharField(max_length=150)
    givenNames = forms.CharField(max_length=150)
    email = forms.EmailField(max_length=254)
    username = UsernameField(max_length=150, validators=[UnicodeUsernameValidator()])
    password = forms.CharField(min_length=8, max_length=256, strip=False)
    passwordConfirmation = forms.CharField(strip=False)

    def clean_password(self):
        value = self.cleaned_data["password"]
        if not value.strip():
            raise forms.ValidationError("Введите пароль")
        return value

    def clean_passwordConfirmation(self):
        value = self.cleaned_data["passwordConfirmation"]
        if "password" in self.cleaned_data and value != self.cleaned_data["password"]:
            raise forms.ValidationError("Пароли не совпадают")
        return value


def profile(user):
    if not user.is_authenticated:
        return None
    return {"id": user.pk, "username": user.username, "firstName": user.first_name,
            "lastName": user.last_name, "admin": user.is_superuser}


@router.get("/csrf")
def token(request):
    return {"token": get_token(request)}


@router.get("/session")
def session(request):
    return {"user": profile(request.user)}


@router.post("/register", auth=public_csrf, response={201: dict, 422: dict})
def register(request, payload: Registration):
    form = RegistrationForm(payload.model_dump())
    if not form.is_valid():
        return Status(422, {key: errors[0] for key, errors in form.errors.items()})
    data = form.cleaned_data
    try:
        with transaction.atomic():
            User.objects.create_user(
                username=data["username"], password=data["password"], email=data["email"],
                first_name=data["givenNames"], last_name=data["lastName"],
            )
    except IntegrityError:
        return Status(422, {"username": "Этот логин уже занят"})
    return Status(201, {"created": True})


@router.post("/login", auth=public_csrf, response={200: dict, 401: dict})
def sign_in(request, payload: Credentials):
    user = authenticate(request, username=User.normalize_username(payload.username.strip()),
                        password=payload.password)
    if not user:
        return Status(401, {"password": "Неверный логин или пароль"})
    login(request, user)
    return {"user": profile(user)}


@router.post("/logout", auth=django_auth)
def sign_out(request):
    logout(request)
    return {"ok": True}


@router.get("/users", auth=admin_only)
def users(request):
    return [profile(user) for user in User.objects.order_by("username")]
