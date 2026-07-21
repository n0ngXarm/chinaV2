# apps/example/services.py — service layer pattern for all Django apps
#
# Rules:
# - Business logic only — no HTTP objects (Request, HttpResponse)
# - ViewSets call services; services call models
# - No direct ORM queries in views
# - All methods are @staticmethod or @classmethod — services are stateless

from django.db import transaction


class ExampleService:
    """
    Pattern for all service classes.
    Replace 'example' with your domain name.
    """

    @staticmethod
    def list(user, filters: dict | None = None):
        """
        Return a queryset for the given user.
        The ViewSet's get_queryset() calls this.
        """
        # qs = YourModel.objects.filter(user=user).order_by("-created_at")
        # if filters and filters.get("search"):
        #     qs = qs.filter(title__icontains=filters["search"])
        # return qs
        raise NotImplementedError("Replace ExampleService with your domain service.")

    @staticmethod
    @transaction.atomic
    def create(user, data: dict):
        """
        Create a resource. Wraps in a transaction.
        data comes pre-validated from the DRF serializer.
        """
        # return YourModel.objects.create(user=user, **data)
        raise NotImplementedError("Replace ExampleService with your domain service.")

    @staticmethod
    @transaction.atomic
    def update(instance, data: dict):
        """Update a resource. data comes pre-validated from the serializer."""
        for attr, value in data.items():
            setattr(instance, attr, value)
        instance.save()
        return instance

    @staticmethod
    def delete(instance) -> None:
        instance.delete()
