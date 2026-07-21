# Template: Laravel (PHP)
Detection: `artisan` file exists AND `composer.json` contains `laravel/framework`

## Required file layout (Laravel conventions — do not deviate)

```
app/
  Http/
    Controllers/
      Api/
        [Feature]Controller.php   <- API controllers (extend Controller)
      [Feature]Controller.php     <- web controllers
    Middleware/
      Authenticate.php            <- already exists in fresh install
      EnsureApiToken.php          <- custom: validates Bearer token
    Requests/
      Store[Feature]Request.php   <- Form Request validation (NOT inline in controller)
      Update[Feature]Request.php

  Models/
    [Feature].php                 <- Eloquent model, $fillable, relationships, casts

  Services/
    [Feature]Service.php          <- business logic (not in controller, not in model)

  Policies/
    [Feature]Policy.php           <- authorization rules (not in controller)

  Providers/
    AppServiceProvider.php

database/
  migrations/
    [timestamp]_create_[table]_table.php
  seeders/
    DatabaseSeeder.php
  factories/
    [Feature]Factory.php

resources/
  views/                          <- Blade templates [if not API-only]
    layouts/
      app.blade.php
    components/                   <- Blade components

routes/
  api.php                         <- API routes (prefix /api automatically)
  web.php                         <- web routes

tests/
  Unit/
    Services/
      [Feature]ServiceTest.php
  Feature/
    Http/
      [Feature]ControllerTest.php

config/
  app.php
  database.php

.env.example
```

## Key Laravel conventions

### Controller — thin, delegates to service
```php
// app/Http/Controllers/Api/ProjectController.php
class ProjectController extends Controller
{
    public function __construct(private ProjectService $service) {}

    public function index(Request $request): JsonResponse
    {
        $projects = $this->service->list(auth()->id(), $request->validated());
        return response()->json(['ok' => true, 'data' => $projects]);
    }

    public function store(StoreProjectRequest $request): JsonResponse
    {
        $project = $this->service->create(auth()->id(), $request->validated());
        return response()->json(['ok' => true, 'data' => $project], 201);
    }
}
```

### Form Request — all validation lives here
```php
// app/Http/Requests/StoreProjectRequest.php
class StoreProjectRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'title'       => ['required', 'string', 'min:1', 'max:100'],
            'description' => ['nullable', 'string', 'max:500'],
        ];
    }
}
```

### Service — business logic only
```php
// app/Services/ProjectService.php
class ProjectService
{
    public function list(int $userId, array $filters = []): LengthAwarePaginator
    {
        return Project::where('user_id', $userId)
            ->latest()
            ->paginate($filters['limit'] ?? 20);
    }

    public function create(int $userId, array $data): Project
    {
        return Project::create([...$data, 'user_id' => $userId]);
    }
}
```

### API response envelope
```php
// Always: { ok: true/false, data: ... } or { ok: false, error: '...' }
return response()->json(['ok' => true,  'data'  => $resource]);
return response()->json(['ok' => false, 'error' => 'Not found'], 404);
```

## Artisan commands after scaffold
```bash
php artisan key:generate
php artisan migrate
php artisan make:controller Api/[Feature]Controller --api
php artisan make:model [Feature] -mfs    # model + migration + factory + seeder
php artisan make:request Store[Feature]Request
```

## Scaffold rules
- Never put validation in controllers — use Form Requests
- Never put business logic in models — use Services
- Never put authorization in controllers — use Policies
- After scaffold, update `.agent/CONTEXT.md` -> Current state snapshot
