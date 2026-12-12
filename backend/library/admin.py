from django.contrib import admin
from .models import WatchlistEntry


@admin.register(WatchlistEntry)
class WatchlistAdmin(admin.ModelAdmin):
    list_display = ["movie", "user", "status", "created_at"]
    list_select_related = ["user", "title"]
    list_editable = ["status"]
    list_filter = ["status"]
    search_fields = ["user__username", "title__name"]
    readonly_fields = ["user", "title", "created_at"]

    def has_add_permission(self, request):
        return False

    @admin.display(description="Фильм")
    def movie(self, entry):
        return entry.title.name
