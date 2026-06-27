<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
// routes/api.php
use App\Http\Controllers\ChildFaceController;
use App\Http\Controllers\StoryController;


Route::get('/stories', [StoryController::class, 'index']);

// Fetch one specific book details
Route::get('/stories/{id}', [StoryController::class, 'show']);

// Upload the Child's Face (Step 1)
Route::post('/child-face', [StoryController::class, 'uploadChildFace']);

// Trigger the Face Swap (Step 2)
// This route matches: POST /api/stories/{id}/face-swap
Route::post('/stories/{id}/face-swap', [StoryController::class, 'generateStory']);


Route::middleware('auth:sanctum')->group(function () {
    Route::get('/cart', [CartController::class, 'getCart']);
    Route::post('/cart/add', [CartController::class, 'add']);
    Route::patch('/cart/item/{id}', [CartController::class, 'updateQuantity']);
    Route::delete('/cart/item/{id}', [CartController::class, 'remove']);
    Route::delete('/cart/clear', [CartController::class, 'clear']);
});






Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);
Route::post('/logout',   [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/me',        [AuthController::class, 'me'])->middleware('auth:sanctum');
