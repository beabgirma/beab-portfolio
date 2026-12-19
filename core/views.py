from django.shortcuts import render

from portofolio_engine.services import get_localized_perspective

from .models import Project
from .translations import get_current_language, get_translations


def home_view(request):
    return render(request, 'core/index.html')


def projects_view(request):
    lang = get_current_language(request)
    projects = [project.localized(lang) for project in Project.objects.order_by('-created_at')]
    return render(request, 'core/projects.html', {'projects': projects})


def section_view(request, category, key):
    lang = get_current_language(request)
    t = get_translations(lang)
    return render(request, 'core/section.html', {
        'title': t[f'{key}_title'],
        'description': t[f'{key}_desc'],
        'entries': get_localized_perspective(lang, category=category),
    })
