from collections import ChainMap

DEFAULT_LANGUAGE = 'en'

LANGUAGE_NAMES = {
    'en': 'English',
    'fr': 'Français',
    'am': 'አማርኛ',
}

TRANSLATIONS = {
    'en': {
        'nav_label': 'Pages',
        'nav_projects': 'Projects',
        'nav_experience': 'Experience',
        'nav_about': 'About',
        'nav_music': 'Music',
        'geez_comment': 'This is your name in Amharic',
        'edit_code': 'Try it with your name',
        'scroll_hint': 'See my work',
        'run_code': 'Run',
        'reset_code': 'Put my name back',
        'code_label': 'Python code for the name above',
        'name': 'Beab Girma Yifrashewa',
        'tagline': 'Software Engineer crafting high-performance backend architectures, cloud systems, and web applications.',

        'about_tag': 'BIO & JOURNEY 🌍',
        'about_title': 'About & Journey',
        'about_desc': 'Lycée Guébramariam alumnus, Computer Science student at UBCO, and deeply rooted in Ethiopian culture.',

        'music_tag': 'SOUND & RHYTHM 🎹',
        'music_title': 'Touches & Rhythm',
        'music_desc': 'Raised by pianist Girma Yifrashewa, music taught me structure and recursion—the exact principles behind clean software design. Inspired by classical piano and production from artists like The Weeknd.',

        'projects_tag': 'ENGINEERING 🚀',
        'projects_title': 'Projects',
        'projects_desc': 'Explore backend architectures, MIS cloud systems, custom databases, and API engineering.',

        'skills_tag': 'EXPERIENCE & SKILLS ⚡',
        'skills_title': 'Experiences & Skills',
        'skills_desc': 'African Union Commission MIS intern, selected delegate for China\'s Ministry of Commerce Seminar in Beijing, combined with core backend stacks and trilingual fluency.',

        'page_title_suffix': 'Computer Science Student & Developer',
        'back_home': '← Home',
        'projects_page_title': 'Projects',
        'projects_page_subtitle': 'What I have built, and the engineering behind it.',
        'view_code': 'View code',
        'view_live': 'Live demo',
        'on_repeat': 'On repeat',
        'empty_state': 'New content is on its way.',
        'not_found_title': 'Page not found',
        'not_found_desc': 'This page does not exist or has moved.',
        'language_label': 'Language',
    },
    'fr': {
        'nav_label': 'Pages',
        'nav_projects': 'Projets',
        'nav_experience': 'Parcours',
        'nav_about': 'À propos',
        'nav_music': 'Musique',
        'geez_comment': 'Voici votre nom en amharique',
        'edit_code': 'Essayez avec votre nom',
        'scroll_hint': 'Voir mon travail',
        'run_code': 'Exécuter',
        'reset_code': 'Remettre mon nom',
        'code_label': 'Code Python du nom ci-dessus',
        'name': 'Beab Girma Yifrashewa',
        'tagline': 'Ingénieur logiciel spécialisé dans les architectures backend haute performance, les systèmes cloud et les applications web.',

        'about_tag': 'BIO & PARCOURS 🌍',
        'about_title': 'À Propos & Parcours',
        'about_desc': 'Ancien élève du Lycée Guébramariam, étudiant en informatique à l\'UBCO, et profondément ancré dans la culture éthiopienne.',

        'music_tag': 'SON & INSPIRATION 🎹',
        'music_title': 'Touches & Rythmes',
        'music_desc': 'Élevé par le pianiste Girma Yifrashewa, la musique m\'a enseigné la structure et la récursivité—les principes mêmes d\'un code propre. Porté par le piano classique et les productions de The Weeknd.',

        'projects_tag': 'INGÉNIERIE 🚀',
        'projects_title': 'Projets',
        'projects_desc': 'Découvrez mes architectures backend, systèmes cloud MIS, bases de données et APIs.',

        'skills_tag': 'EXPÉRIENCES & COMPÉTENCES ⚡',
        'skills_title': 'Expériences & Compétences',
        'skills_desc': 'Stagiaire MIS à la Commission de l\'Union Africaine, délégué au séminaire du Ministère du Commerce à Pékin, alliés à des compétences techniques et un profil trilingue.',

        'page_title_suffix': 'Étudiant en informatique et développeur',
        'back_home': '← Accueil',
        'projects_page_title': 'Projets',
        'projects_page_subtitle': 'Ce que j\'ai construit, et l\'ingénierie derrière chaque projet.',
        'view_code': 'Voir le code',
        'view_live': 'Démo en ligne',
        'on_repeat': 'En boucle',
        'empty_state': 'Du nouveau contenu arrive bientôt.',
        'not_found_title': 'Page introuvable',
        'not_found_desc': 'Cette page n\'existe pas ou a été déplacée.',
        'language_label': 'Langue',
    },
    'am': {
        'nav_label': 'ገጾች',
        'nav_projects': 'ፕሮጀክቶች',
        'nav_experience': 'ልምድ',
        'nav_about': 'ስለ እኔ',
        'nav_music': 'ሙዚቃ',
        'geez_comment': 'ይህ ስምዎ በአማርኛ ነው',
        'edit_code': 'በስምዎ ይሞክሩ',
        'scroll_hint': 'ስራዎቼን ይመልከቱ',
        'run_code': 'አስኪድ',
        'reset_code': 'ስሜን መልስ',
        'code_label': 'ከላይ ላለው ስም የPython ኮድ',
        'name': 'በአብ ግርማ ይፍራሸዋ',
        'tagline': 'የሶፍትዌር ኢንጂነር፤ ከፍተኛ አፈፃፀም ያላቸውን የኋለኛ ክፍል (Backend) ሲስተሞች፣ የክላውድ መዋቅሮችን እና የዌብ መተግበሪያዎችን የሚገነባ።',

        'about_tag': 'ታሪክ እና ጉዞ 🌍',
        'about_title': 'ስለ እኔ እና ጉዞዬ',
        'about_desc': 'የሊሴ ገብረማሪያም ተማሪ የነበርኩ፣ በUBCO የኮምፒውተር ሳይንስ ተማሪ እና ከኢትዮጵያ ባህል ጋር ጠንካራ ቁርኝት ያለው።',

        'music_tag': 'ዜማ እና ድምፅ 🎹',
        'music_title': 'ቁልፎች እና ዜማ',
        'music_desc': 'በአባቴ በግርማ ይፍራሸዋ ሙዚቃ አድጌ፣ የሙዚቃ ቅደም-ተከተል ከኮምፒውተር ሳይንስ አልጎሪዝም ጋር ያለውን ግንኙነት ተረድቻለሁ። በፒያኖ ዜማዎች እና በThe Weeknd ስራዎች እነሳሳለሁ።',

        'projects_tag': 'ኢንጅነሪንግ 🚀',
        'projects_title': 'ፕሮጀክቶች',
        'projects_desc': 'የኋለኛ ክፍል (Backend) ሲስተሞችን፣ የክላውድ ዳሽቦርዶችን እና APIs ይመልከቱ።',

        'skills_tag': 'ልምድ እና ክህሎት ⚡',
        'skills_title': 'የስራ ልምድ እና ክህሎቶች',
        'skills_desc': 'በአፍሪካ ህብረት የMIS ተለማማጅ፣ በቤጂንግ የቻይና ንግድ ሚኒስቴር ሴሚናር ተወካይ፣ ከሶፍትዌር ኢንጂነሪንግ እና የሶስት ቋንቋዎች ችሎታ ጋር።',

        'page_title_suffix': 'የኮምፒውተር ሳይንስ ተማሪ',
        'back_home': '← መነሻ',
        'projects_page_title': 'ፕሮጀክቶች',
        'projects_page_subtitle': 'የገነባኋቸው ስራዎች።',
        'view_code': 'ኮዱን ይመልከቱ',
        'view_live': 'ቀጥታ ማሳያ',
        'on_repeat': 'በተደጋጋሚ የማዳምጠው',
        'empty_state': 'አዲስ ይዘት በቅርቡ ይመጣል።',
        'not_found_title': 'ገጹ አልተገኘም',
        'not_found_desc': 'ይህ ገጽ የለም ወይም ተዛውሯል።',
        'language_label': 'ቋንቋ',
    }
}


def get_current_language(request):
    """
    Checks URL query parameter '?lang=' first, falls back to session, then defaults to English.
    Saves language choice in session so navigation keeps state.
    """
    lang = request.GET.get('lang')
    if lang in TRANSLATIONS:
        if request.session.get('lang') != lang:
            request.session['lang'] = lang
        return lang
    lang = request.session.get('lang')
    return lang if lang in TRANSLATIONS else DEFAULT_LANGUAGE


def get_translations(lang):
    return ChainMap(TRANSLATIONS[lang], TRANSLATIONS[DEFAULT_LANGUAGE])