from django.contrib import admin
from django.urls import path

from accounts.api import router as accounts
from catalog.api import api
from library.api import router as library

api.add_router("/auth", accounts)
api.add_router("/library", library)
urlpatterns = [path("api/", api.urls), path("django-admin/", admin.site.urls)]
