# Template: Django (Python)
Detection: `manage.py` exists AND `django` in `requirements.txt` or `pyproject.toml`

## Project layout (follows Django best practice — not the default single-app layout)

```
[project_name]/             <- Django project config
  __init__.py
  settings/
    base.py                 <- shared settings
    development.py          <- dev overrides
    production.py           <- prod overrides (reads from env)
  urls.py                   <- root URL configuration
  wsgi.py
  asgi.py

apps/                       <- all Django apps live here (not at root)
  [feature]/
    __init__.py
    models.py               <- data layer
    serializers.py          <- DRF serializers (validation + serialization)
    views.py                <- ViewSets or APIViews (thin — call services)
    services.py             <- business logic (no HTTP objects here)
    urls.py                 <- app-level URL patterns
    admin.py                <- admin registrations
    tests/
      test_models.py
      test_views.py
      test_services.py

  users/                    <- always a separate app
    models.py               <- custom User model (always — never use default)
    serializers.py
    views.py
    services.py
    urls.py

config/                     <- environment and infrastructure config
  .env.example
  requirements/
    base.txt
    development.txt
    production.txt

templates/                  <- Django templates [if not API-only]
  base.html
  [feature]/

static/                     <- collected static files
staticfiles/                <- [gitignored] output of collectstatic
```

## Root files
- `manage.py`
- `pyproject.toml` or `setup.cfg`
- `.env.example`
- `.gitignore`
- `Dockerfile` [if containerized]

## Key Django conventions

### Custom User model (always — configure before first migration)
```python
# apps/users/models.py
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    email = models.EmailField(unique=True)
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

# settings/base.py
AUTH_USER_MODEL = 'users.User'
```

### Thin ViewSet — delegates to service
```python
# apps/projects/views.py
from rest_framework import viewsets, permissions
from .services import ProjectService
from .serializers import ProjectSerializer

class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return ProjectService.list(user=self.request.user)

    def perform_create(self, serializer):
        ProjectService.create(
            user=self.request.user,
            data=serializer.validated_data
        )
```

### Service layer
```python
# apps/projects/services.py
from .models import Project

class ProjectService:
    @staticmethod
    def list(user, filters=None):
        qs = Project.objects.filter(user=user).order_by('-created_at')
        return qs

    @staticmethod
    def create(user, data: dict) -> Project:
        return Project.objects.create(user=user, **data)
```

### DRF serializer (validation lives here — not in views)
```python
# apps/projects/serializers.py
from rest_framework import serializers
from .models import Project

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Project
        fields = ['id', 'title', 'description', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_title(self, value):
        if len(value.strip()) < 1:
            raise serializers.ValidationError('Title cannot be empty.')
        return value.strip()
```

## Management commands after scaffold
```bash
python manage.py startapp [feature]   # then move to apps/
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
```

## Scaffold rules
- Always create custom User model before any other migration
- Business logic goes in `services.py` — not in views, not in models
- Validation goes in serializers — not in views, not in services
- Settings split into base/dev/prod — never one monolithic `settings.py`
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
