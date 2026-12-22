<?php

use App\Http\Controllers\Api\AdminAuthController;
use App\Http\Controllers\Api\SiteContentController;
use App\Http\Middleware\AdminAuth;
use Illuminate\Support\Facades\Route;

Route::get('/health', fn () => response()->json(['status' => 'ok', 'app' => 'Yolanda API']));

Route::get('/site-content', [SiteContentController::class, 'show']);

Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login']);

    Route::middleware(AdminAuth::class)->group(function () {
        Route::get('/me', [AdminAuthController::class, 'me']);
        Route::post('/logout', [AdminAuthController::class, 'logout']);
        Route::put('/credentials', [AdminAuthController::class, 'updateCredentials']);
        Route::put('/site-content', [SiteContentController::class, 'update']);
        Route::post('/site-content/reset', [SiteContentController::class, 'reset']);
        Route::post('/upload', [SiteContentController::class, 'uploadImage']);
    });
});
