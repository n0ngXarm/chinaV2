<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

/**
 * BaseController — JSON response helpers for all API controllers.
 * All API controllers extend this class, not the root Controller.
 */
abstract class BaseController extends Controller
{
    protected function ok(mixed $data, int $status = 200): JsonResponse
    {
        return response()->json(['ok' => true, 'data' => $data], $status);
    }

    protected function created(mixed $data): JsonResponse
    {
        return $this->ok($data, 201);
    }

    protected function fail(string $error, int $status = 400, mixed $details = null): JsonResponse
    {
        $body = ['ok' => false, 'error' => $error];
        if ($details !== null) {
            $body['details'] = $details;
        }
        return response()->json($body, $status);
    }

    protected function notFound(string $resource = 'Resource'): JsonResponse
    {
        return $this->fail("{$resource} not found", 404);
    }
}
