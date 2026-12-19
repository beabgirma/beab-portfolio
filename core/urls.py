from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('projects/', views.projects_view, name='projects'),
    path('about/', views.section_view, {'category': 'about', 'key': 'about'}, name='about'),
    path('music/', views.section_view, {'category': 'music', 'key': 'music'}, name='music'),
    path('experience/', views.section_view, {'category': 'experience', 'key': 'skills'}, name='experience'),
]
