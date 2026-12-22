<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteContent;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SiteContentController extends Controller
{
    public function show(): JsonResponse
    {
        $record = SiteContent::where('key', 'main')->first();

        if (! $record) {
            return response()->json(['content' => null]);
        }

        return response()->json([
            'content' => $record->payload,
            'updated_at' => $record->updated_at,
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'content' => ['required', 'array'],
            'content.universes' => ['required', 'array'],
        ]);

        $record = SiteContent::updateOrCreate(
            ['key' => 'main'],
            ['payload' => $validated['content']]
        );

        return response()->json([
            'ok' => true,
            'content' => $record->payload,
            'updated_at' => $record->updated_at,
        ]);
    }

    public function reset(): JsonResponse
    {
        SiteContent::where('key', 'main')->delete();

        return response()->json(['ok' => true]);
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => ['required', 'image', 'max:5120'],
        ]);

        $path = $request->file('image')->store('uploads', 'public');
        $url = rtrim(config('app.url'), '/').Storage::url($path);

        return response()->json([
            'ok' => true,
            'url' => $url,
            'path' => $path,
        ]);
    }
}
