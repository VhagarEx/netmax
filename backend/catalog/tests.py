from django.contrib.auth.models import User
from django.test import TestCase
from django.db import connection
from django.test.utils import CaptureQueriesContext
from .models import Title


class CatalogTests(TestCase):
    fixtures = ["films"]
    data = {"name": "Проба", "year": 2020, "genre_id": 1,
            "description": "Проверка", "poster_path": ""}

    def setUp(self):
        self.client.force_login(User.objects.create_superuser("editor"))

    def test_docs(self):
        for path in ["/api/docs", "/api/openapi.json"]:
            self.assertEqual(self.client.get(path).status_code, 200)

    def test_search(self):
        self.assertEqual(len(self.client.get("/api/titles").json()), 18)
        rows = self.client.get("/api/titles", {"q": "  дЮнА ", "genre": "Фантастика"}).json()
        self.assertEqual([x["id"] for x in rows], [6])
        self.assertEqual(rows[0]["posterPath"], "/posters/dune.jpg")

    def test_validation(self):
        for bad in [{"name": " "}, {"year": 1887}, {"year": 2020.5},
                    {"genre_id": 999}, {"poster_path": "https://example.org"},
                    {"description": ""}]:
            response = self.client.post("/api/titles", self.data | bad, content_type="application/json")
            self.assertEqual(response.status_code, 422)
        self.assertEqual(Title.objects.count(), 18)

    def test_links(self):
        links = {"trailer": "https://youtu.be/zSWdZVtXT7E?si=abc",
                 "imdb": "https://www.imdb.com/title/tt0816692/?ref_=abc"}
        response = self.client.post("/api/titles", self.data | links, content_type="application/json")
        self.assertEqual(response.status_code, 201)
        movie = response.json()
        self.assertEqual(movie["trailer"], "zSWdZVtXT7E")
        self.assertEqual(movie["imdb"], "tt0816692")
        path = f"/api/titles/{movie['id']}"
        changes = {"trailer": "https://www.youtube.com/watch?v=mqqft2x_Aa4&t=10"}
        edited = self.client.put(path, self.data | changes, content_type="application/json")
        self.assertEqual(edited.json()["trailer"], "mqqft2x_Aa4")
        self.assertEqual(edited.json()["imdb"], "tt0816692")
        for bad in [{"imdb": "https://example.org/title/tt0816692/"},
                    {"trailer": "https://youtu.be/short"}]:
            response = self.client.put(path, self.data | bad, content_type="application/json")
            self.assertEqual(response.status_code, 422)
        clear = self.data | {"trailer": "", "imdb": ""}
        self.client.put(path, clear, content_type="application/json")
        saved = self.client.get(path).json()
        self.assertEqual((saved["trailer"], saved["imdb"]), ("", ""))

    def test_lifecycle(self):
        with CaptureQueriesContext(connection) as queries:
            created = self.client.post("/api/titles", self.data, content_type="application/json")
            self.assertEqual(created.status_code, 201)
            url = f"/api/titles/{created.json()['id']}"
            self.assertEqual(self.client.get(url).json()["name"], "Проба")
            edited = self.client.put(url, self.data | {"year": 2019}, content_type="application/json")
            self.assertEqual(edited.status_code, 200)
            self.assertEqual(self.client.get(url).json()["year"], 2019)
            self.assertEqual(self.client.delete(url).status_code, 204)
            self.assertEqual(self.client.get(url).status_code, 404)
        for verb in ["SELECT", "INSERT", "UPDATE", "DELETE"]:
            self.assertTrue(any(row["sql"].startswith(verb) for row in queries))
