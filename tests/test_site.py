import re
from pathlib import Path

import pytest
from django.core.management import call_command

from core.models import Project
from core.translations import TRANSLATIONS, get_translations
from portofolio_engine.models import Perspective, PerspectiveTranslation

pytestmark = pytest.mark.django_db
PAGES = ['/', '/about/', '/music/', '/projects/', '/experience/']


@pytest.mark.parametrize('lang', TRANSLATIONS)
@pytest.mark.parametrize('path', PAGES)
def test_every_page_renders_in_every_language(client, path, lang):
    response = client.get(path, {'lang': lang})
    assert response.status_code == 200
    assert f'<html lang="{lang}">' in response.content.decode()


def test_every_home_page_link_resolves(client):
    html = client.get('/').content.decode()
    links = re.findall(r'<a href="([^"]+)" class="bento-card', html)
    assert len(links) == 4
    assert all(client.get(link).status_code == 200 for link in links)


def test_every_template_key_exists_in_every_language():
    templates = Path(__file__).parent.parent.joinpath('core/templates').rglob('*.html')
    used = {key for path in templates for key in re.findall(r'\bt\.(\w+)', path.read_text(encoding='utf-8'))}
    assert used
    for lang, strings in TRANSLATIONS.items():
        assert used <= strings.keys(), f'{lang} is missing {used - strings.keys()}'


def test_missing_key_falls_back_to_english(monkeypatch):
    monkeypatch.delitem(TRANSLATIONS['am'], 'view_code')
    assert get_translations('am')['view_code'] == TRANSLATIONS['en']['view_code']


def test_language_persists_and_ignores_unknown_codes(client):
    client.get('/', {'lang': 'fr'})
    assert client.get('/about/').context['current_lang'] == 'fr'
    assert client.get('/', {'lang': 'xx'}).context['current_lang'] == 'fr'


def test_stale_session_language_defaults_to_english(client):
    client.get('/', {'lang': 'fr'})
    session = client.session
    session['lang'] = 'removed'
    session.save()
    assert client.get('/').context['current_lang'] == 'en'


def test_project_falls_back_per_field(client):
    Project.objects.create(title='Engine', title_fr='Moteur', description='English text', tech_stack='Python, , Django')
    project = client.get('/projects/', {'lang': 'fr'}).context['projects'][0]
    assert project['title'] == 'Moteur'
    assert project['description'] == 'English text'
    assert project['tech_tags'] == ['Python', 'Django']


def test_section_shows_only_its_own_category(client):
    for category in ('about', 'music'):
        parent = Perspective.objects.create(category=category)
        PerspectiveTranslation.objects.create(perspective=parent, language='en', title=category, content='text')
    entries = client.get('/music/', {'lang': 'am'}).context['entries']
    assert [(entry['title'], entry['language']) for entry in entries] == [('music', 'en')]


def test_unknown_page_uses_translated_404(client):
    response = client.get('/nope/', {'lang': 'fr'})
    assert response.status_code == 404
    assert TRANSLATIONS['fr']['not_found_title'] in response.content.decode()


@pytest.mark.parametrize('lang', TRANSLATIONS)
def test_saved_content_is_complete_in_every_language(client, lang):
    call_command('loaddata', 'content', verbosity=0)
    projects = client.get('/projects/', {'lang': lang}).context['projects']
    entries = client.get('/about/', {'lang': lang}).context['entries']
    suffix = '' if lang == 'en' else f'_{lang}'
    assert len(projects) == Project.objects.count() > 0
    assert all(getattr(project, f'description{suffix}') for project in Project.objects.all())
    assert entries and all(entry['language'] == lang for entry in entries)
