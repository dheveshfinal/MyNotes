from django.http import JsonResponse
from django.db import connection
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def get_category(request, categoryName):
    try:
        with connection.cursor() as cursor:
            # Find category (case-insensitive)
            cursor.execute(
                "SELECT id, category FROM category WHERE LOWER(category) = LOWER(%s)",
                [categoryName],
            )
            category_row = cursor.fetchone()

            if not category_row:
                return JsonResponse({"error": "Category not found"}, status=404)

            category_id, category_actual = category_row

            # Fetch add_new records including id
            cursor.execute(
                "SELECT id, title, content FROM add_new WHERE category_id = %s",
                [category_id],
            )
            rows = cursor.fetchall()

        data = {
            "category": category_actual,  # actual case
            "items": [{"id": row[0], "title": row[1], "content": row[2]} for row in rows],
        }

        return JsonResponse(data)

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)
