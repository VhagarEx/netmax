from django.db import models


class Genre(models.Model):
    name = models.CharField(max_length=60, unique=True)


class Title(models.Model):
    name = models.CharField(max_length=180)
    year = models.PositiveSmallIntegerField()
    description = models.TextField()
    genre = models.ForeignKey(Genre, on_delete=models.PROTECT, related_name="titles")
    poster_path = models.CharField(max_length=180, blank=True)
    backdrop_path = models.CharField(max_length=180, blank=True)
    slug = models.SlugField(blank=True)
    minutes = models.PositiveSmallIntegerField(null=True, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, null=True, blank=True)
    imdb = models.CharField(max_length=20, blank=True)
    trailer = models.CharField(max_length=20, blank=True)
