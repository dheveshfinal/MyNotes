import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.db import connection

@csrf_exempt
def Add_data(request):
    if request.method == "POST":
        try:
            print("Request body:", request.body)  # debug
            data = json.loads(request.body.decode("utf-8"))
            print("Parsed data:", data)

            category_name = data.get("category")
            title = data.get("title")
            content = data.get("content")

            if not category_name or not title or not content:
                return JsonResponse({"message": "Missing fields"}, status=400)

            with connection.cursor() as cursor:
                cursor.execute(
                    "SELECT id FROM category WHERE category = %s", [category_name.capitalize()]
                )
                res = cursor.fetchone()
                print("Category query result:", res)

                if res is None:
                    return JsonResponse({"message": "Category not found"}, status=400)

                category_id = res[0]

                cursor.execute(
                    "INSERT INTO add_new (category_id, title, content) VALUES (%s, %s, %s)",
                    (category_id, title, content)
                )

            return JsonResponse({"message": "Data inserted successfully"})

        except Exception as e:
            print("Error in Add_data:", str(e))  # log the error
            return JsonResponse({"message": f"Error: {str(e)}"}, status=500)

    return JsonResponse({"message": "Invalid request method"}, status=405)
