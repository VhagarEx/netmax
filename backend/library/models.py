from django.conf import settings
from django.db import models


class WatchlistEntry(models.Model):
    class Status(models.TextChoices):
        PLANNED = "planned", "Буду смотреть"
        WATCHED = "watched", "Посмотрел"

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    title = models.ForeignKey("catalog.Title", on_delete=models.CASCADE)
    status = models.CharField(max_length=10, choices=Status, default=Status.PLANNED)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(fields=["user", "title"], name="one_entry_per_movie"),
            models.CheckConstraint(condition=models.Q(status__in=["planned", "watched"]),
                                   name="valid_watch_status"),
        ]
        verbose_name = "запись списка"
        verbose_name_plural = "списки пользователей"

    def __str__(self):
        return f"{self.user.username} · {self.title.name}"
