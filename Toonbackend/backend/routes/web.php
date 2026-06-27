<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\StoryController;
// صفحة البداية
Route::get('/', function () {
});

// login & register
// Route::post('/login', [AuthController::class, 'login']);

// Route::post('/register', [AuthController::class, 'register']);

// // home (محمي)
// Route::get('/home', function () {
//     return view('home');
// })->name('home')->middleware('auth');

// المتجر (من قاعدة البيانات)
Route::get('/store', [StoreController::class, 'index'])->name('store');

// السلة (باستخدام CartController فقط)
// Route::get('/cart', [CartController::class, 'viewCart'])->name('cart');
// Route::get('/cart/add/{id}', [CartController::class, 'addToCart'])->name('cart.add');
// Route::get('/cart/remove/{id}', [CartController::class, 'removeFromCart'])->name('cart.remove');
// Route::get('/cart/clear', [CartController::class, 'clearCart'])->name('cart.clear');


Route::get('/stories/{id}', [StoryController::class, 'show'])
    ->name('stories.show');
