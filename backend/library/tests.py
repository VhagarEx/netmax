from django.contrib.auth.models import User
from django.test import Client, TestCase

from .models import WatchlistEntry


class AccessTests(TestCase):
    fixtures = ["films"]
    credentials = {"username": "reader", "password": "test-only-123"}

    def setUp(self):
        self.client = Client(enforce_csrf_checks=True)

    def send(self, path, data=None, method="post"):
        token = self.client.get("/api/auth/csrf").json()["token"]
        return getattr(self.client, method)(
            "/api/" + path, data or {}, content_type="application/json",
            HTTP_X_CSRFTOKEN=token,
        )

    def test_registration_login_logout(self):
        data = dict(self.credentials, email="a@example.org", givenNames="Анна",
                    lastName="Орлова", passwordConfirmation=self.credentials["password"])
        self.assertEqual(self.send("auth/register", data | {"admin": True}).status_code, 422)
        for bad in [{"givenNames": " "}, {"email": "x"}, {"password": "1234567"},
                    {"passwordConfirmation": "another-password"}]:
            self.assertEqual(self.send("auth/register", data | bad).status_code, 422)
        self.assertEqual(self.send("auth/register", data).status_code, 201)
        self.assertEqual(self.send("auth/register", data).status_code, 422)
        user = User.objects.get()
        self.assertFalse(user.is_staff or user.is_superuser)
        self.assertTrue(user.check_password(data["password"]))
        wrong = self.credentials | {"password": "incorrect"}
        self.assertEqual(self.send("auth/login", wrong).status_code, 401)
        self.assertEqual(self.send("auth/login", self.credentials).status_code, 200)
        self.assertEqual(self.client.get("/api/auth/session").json()["user"]["id"], user.id)
        self.assertEqual(self.send("auth/logout").status_code, 200)
        self.assertEqual(self.client.get("/api/library").status_code, 401)

    def test_csrf(self):
        for endpoint in ["login", "register"]:
            response = self.client.post("/api/auth/" + endpoint, self.credentials,
                                        content_type="application/json")
            self.assertEqual(response.status_code, 403)
        self.client.force_login(User.objects.create_superuser("admin"))
        for path in ["auth/logout", "titles", "library"]:
            self.assertEqual(self.client.post("/api/" + path, {},
                                              content_type="application/json").status_code, 403)

    def test_restore_watched_movie(self):
        self.client.force_login(User.objects.create_user("viewer"))
        entry = self.send("library", {"title_id": 6}).json()
        self.assertEqual(entry["status"], "planned")
        path = f"library/{entry['id']}"
        self.send(path, {"status": "watched"}, "patch")
        self.assertEqual(self.send(path, method="delete").status_code, 204)
        restored = self.send("library", {"title_id": 6, "status": "watched"})
        self.assertEqual(restored.status_code, 201)
        self.assertEqual(restored.json()["status"], "watched")

    def test_isolation_and_admin(self):
        a = User.objects.create_user("a")
        b = User.objects.create_user("b")
        admin = User.objects.create_superuser("root")
        self.client.force_login(a)
        payload = {"title_id": 6}
        entry = self.send("library", payload)
        self.assertEqual(entry.status_code, 201)
        path = "library/" + str(entry.json()["id"])
        self.assertEqual(self.send("library", payload).status_code, 409)
        self.assertEqual(self.send(path, {"status": "invalid"}, "patch").status_code, 422)
        watched = {"status": "watched"}
        self.assertEqual(self.send(path, watched, "patch").status_code, 200)
        self.client.force_login(b)
        self.assertEqual(self.client.get("/api/library").json(), [])
        self.assertEqual(self.send("library", payload).status_code, 201)
        self.assertEqual(self.client.get("/api/" + path).status_code, 404)
        self.assertEqual(self.send(path, watched, "patch").status_code, 404)
        self.assertEqual(self.send(path, method="delete").status_code, 404)
        self.assertEqual(self.send("titles/6", method="delete").status_code, 403)
        self.assertEqual(self.client.get("/api/auth/users").status_code, 403)
        self.assertEqual(self.client.get("/api/library/all").status_code, 403)
        mod = path.replace("library/", "library/all/")
        self.assertEqual(self.send(mod, watched, "patch").status_code, 403)
        self.client.force_login(admin)
        self.assertEqual(len(self.client.get("/api/library/all").json()), 2)
        self.assertEqual(self.send(mod, {"status": "planned"}, "patch").status_code, 200)
        self.client.force_login(a)
        self.assertEqual(self.client.get("/api/" + path).json()["status"], "planned")
        self.assertEqual(self.send(path, method="delete").status_code, 204)
        self.assertEqual(WatchlistEntry.objects.get().user, b)
        self.assertEqual(self.client.get("/api/titles/6").status_code, 200)
