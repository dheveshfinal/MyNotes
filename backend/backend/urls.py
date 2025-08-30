from django.urls import path
from components import auth, dashboard, add_data, category,delete,save_item   # 👈 import your category view file

urlpatterns = [
    path("register", auth.register, name="register"),
    path("login", auth.login, name="login"),
    path("dashboard/", dashboard.Dashboard, name="Dashboard"),
    path("add_data", add_data.Add_data, name="Add_data"),

    # new dynamic route
     path("category/<str:categoryName>/", category.get_category, name="get_category"),
     path("items/<int:id>/",delete.item_delete,name="item_delete"),
     path("saveitem/<int:id>/", save_item.saveitem, name="saveitem")

]
