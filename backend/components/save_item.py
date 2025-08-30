from django.http import JsonResponse
from django.db import connection
from django.views.decorators.csrf import csrf_exempt
import json

@csrf_exempt
def saveitem(request, id):
    if request.method == "PUT":
        try:
            data = json.loads(request.body.decode("utf-8"))
            title = data.get("title")
            content = data.get("content")

            with connection.cursor() as cursor:
                cursor.execute(
    "UPDATE add_new SET title = %s, content = %s WHERE id = %s",
    [title, content, id],
)


            return JsonResponse({"status": "success", "message": "Item updated successfully"})
        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)}, status=500)
    else:
        return JsonResponse({"status": "error", "message": "Invalid request method"}, status=400)
