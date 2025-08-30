import json
import bcrypt
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import connection


@csrf_exempt
def register(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            name = data.get("name")
            email = data.get("email")
            password = data.get("password")

            if not name or not email or not password:
                return JsonResponse({"error": "The input is missing"}, status=400)

            if len(password) < 4:
                return JsonResponse({"error": "The password is too short"}, status=400)

            # Hash password with bcrypt
            hashed_pw = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")

            with connection.cursor() as cursor:
                cursor.execute(
                    "INSERT INTO users (name, email, password) VALUES (%s, %s, %s)",
                    [name, email, hashed_pw]
                )


            return JsonResponse({"message": "The data inserted successfully"})

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)


@csrf_exempt
def login(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            email = data.get("email")
            password = data.get("password")

            if not email or not password:
                return JsonResponse({"error": "Input the data first"}, status=400)

            with connection.cursor() as cursor:
                cursor.execute("SELECT password FROM users WHERE email=%s", [email])
                row = cursor.fetchone()

            if not row:
                return JsonResponse({"error": "User not found"}, status=404)

            db_password = row[0]  # this is the hashed password from DB

            if bcrypt.checkpw(password.encode("utf-8"), db_password.encode("utf-8")):
                return JsonResponse({"message": "Successfully logged in"})
            else:
                return JsonResponse({"error": "Invalid credentials"}, status=401)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"message": "Send a POST request with email and password"})
