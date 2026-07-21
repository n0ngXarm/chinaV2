<?php

namespace App\Services;

use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * ExampleService — pattern for all service classes.
 *
 * Rules:
 * - Business logic only — no HTTP objects (Request, Response)
 * - No direct Eloquent calls in controllers; always go through a service
 * - One service per domain feature
 */
class ExampleService
{
    /**
     * List resources with pagination.
     * @param int $userId
     * @param array{limit?: int, page?: int} $filters
     */
    public function list(int $userId, array $filters = []): LengthAwarePaginator
    {
        $limit = min($filters['limit'] ?? 20, 100);

        // Replace with your model:
        // return YourModel::where('user_id', $userId)->latest()->paginate($limit);
        throw new \RuntimeException('Replace ExampleService with your domain service.');
    }

    /**
     * Create a resource.
     * @param int $userId
     * @param array<string, mixed> $data — pre-validated by Form Request
     */
    public function create(int $userId, array $data): mixed
    {
        // return YourModel::create([...$data, 'user_id' => $userId]);
        throw new \RuntimeException('Replace ExampleService with your domain service.');
    }
}
