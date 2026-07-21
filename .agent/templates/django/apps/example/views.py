# apps/example/views.py — thin ViewSet; delegates to service layer
#
# Rules:
# - No business logic here — parse request, call service, return response
# - Validation goes in serializers, not here
# - Authorization goes in permission_classes or get_queryset(), not here

from rest_framework import viewsets, permissions, status
from rest_framework.response import Response

# from .models import YourModel
# from .serializers import YourSerializer
# from .services import ExampleService


class ExampleViewSet(viewsets.ModelViewSet):
    """
    Pattern for all ViewSets. Replace with your domain model.

    Standard actions provided by ModelViewSet:
    list   -> GET  /api/examples/
    create -> POST /api/examples/
    retrieve -> GET  /api/examples/{id}/
    update   -> PUT  /api/examples/{id}/
    partial_update -> PATCH /api/examples/{id}/
    destroy  -> DELETE /api/examples/{id}/
    """

    # serializer_class = YourSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # return ExampleService.list(user=self.request.user)
        raise NotImplementedError

    def perform_create(self, serializer):
        # ExampleService.create(
        #     user=self.request.user,
        #     data=serializer.validated_data,
        # )
        raise NotImplementedError
