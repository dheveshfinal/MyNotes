from django.http import JsonResponse
from django.db import connection
from django.views.decorators.csrf import csrf_exempt

@csrf_exempt
def Dashboard(request):
    if request.method == "GET":
        try:
            with connection.cursor() as cursor:
                cursor.execute("""
                    SELECT c.category, a.title, a.content, a.created_at
                    FROM add_new AS a
                    JOIN category AS c ON c.id = a.category_id;
                """)
                rows = cursor.fetchall()

            data = [
                {
                    "category": row[0],
                    "title": row[1],
                    "content": row[2],
                    "created_date": row[3].strftime("%Y-%m-%d") if row[3] else None
                }
                for row in rows
            ]
            return JsonResponse(data, safe=False)

        except Exception as e:
            return JsonResponse({"error": str(e)}, status=500)
