<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AdminToken;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminAuthController extends Controller
{
    private function ensureDefaultAdmin(): void
    {
        if (User::count() === 0) {
            User::create([
                'name' => 'Admin Yolanda',
                'email' => env('ADMIN_EMAIL', 'admin@yolandandmore.com'),
                'password' => Hash::make(env('ADMIN_PASSWORD', 'Yolanda2026!')),
            ]);
        }
    }

    public function login(Request $request): JsonResponse
    {
        $this->ensureDefaultAdmin();

        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::whereRaw('LOWER(email) = ?', [strtolower(trim($validated['email']))])->first();

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            return response()->json(['message' => 'Identifiants incorrects.'], 401);
        }

        $plainToken = Str::random(64);
        AdminToken::create([
            'user_id' => $user->id,
            'token_hash' => hash('sha256', $plainToken),
            'expires_at' => now()->addDays(7),
        ]);

        return response()->json([
            'token' => $plainToken,
            'email' => $user->email,
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'email' => $request->user()->email,
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        $tokenId = $request->attributes->get('admin_token_id');
        if ($tokenId) {
            AdminToken::where('id', $tokenId)->delete();
        }

        return response()->json(['ok' => true]);
    }

    public function updateCredentials(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'max:255'],
            'password' => ['required', 'string', 'min:6', 'max:255'],
        ]);

        $user = $request->user();
        $user->email = trim($validated['email']);
        $user->password = Hash::make($validated['password']);
        $user->save();

        return response()->json([
            'ok' => true,
            'email' => $user->email,
        ]);
    }
}
