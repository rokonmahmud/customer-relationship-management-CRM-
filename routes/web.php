<?php

use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', ''])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::resource('dashboard/products', ProductController::class);
    Route::resource('dashboard/customers', CustomerController::class);
   
});

require __DIR__.'/settings.php';
