<?php

namespace App\Http\Middleware;

use App\Models\AdminToken;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    public function handle(Request $request, Closure $next): Response
    {
        $bearer = $request->bearerToken();
        if (! $bearer) {
            return response()->json(['message' => 'Non authentifié.'], 401);
        }

        $tokenHash = hash('sha256', $bearer);
        $record = AdminToken::with('user')->where('token_hash', $tokenHash)->first();

        if (! $record || ! $record->user || ($record->expires_at && $record->expires_at->isPast())) {
            return response()->json(['message' => 'Session expirée ou invalide.'], 401);
        }

        $request->setUserResolver(fn () => $record->user);
        $request->attributes->set('admin_token_id', $record->id);

        return $next($request);
    }
}
