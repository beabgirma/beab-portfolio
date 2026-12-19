from .translations import LANGUAGE_NAMES, get_current_language, get_translations


def language(request):
    lang = get_current_language(request)
    return {
        't': get_translations(lang),
        'current_lang': lang,
        'languages': LANGUAGE_NAMES,
    }
