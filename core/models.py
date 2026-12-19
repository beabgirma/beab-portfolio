from django.db import models

class Project(models.Model):
    title = models.CharField(max_length=200)
    title_fr = models.CharField(max_length=200, blank=True, null=True)
    title_am = models.CharField(max_length=200, blank=True, null=True)

    description = models.TextField()
    description_fr = models.TextField(blank=True, null=True)
    description_am = models.TextField(blank=True, null=True)

    tech_stack = models.CharField(max_length=200, blank=True)
    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    def localized(self, lang):
        return {
            'title': getattr(self, f'title_{lang}', None) or self.title,
            'description': getattr(self, f'description_{lang}', None) or self.description,
            'tech_tags': [tag.strip() for tag in self.tech_stack.split(',') if tag.strip()],
            'github_url': self.github_url,
            'live_url': self.live_url,
        }
