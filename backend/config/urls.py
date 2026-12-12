from django.urls import path
from catalog.api import api

urlpatterns = [path("api/", api.urls)]
