<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Story;

class StoreController extends Controller
{
    public function index()
    {
        $stories = Story::all();
        return view('store', compact('stories'));
    }

    public function addToCart(Request $request)
    {
        $cart = session()->get('cart', []);
        $id = $request->id;

        if (!isset($cart[$id])) {
            $cart[$id] = [
                'title' => $request->title,
                'price' => $request->price,
                'quantity' => 1
            ];
        } else {
            $cart[$id]['quantity'] += 1;
        }

        session()->put('cart', $cart);

        return redirect()->route('cart');
    }

    public function cart()
    {
        $cart = session()->get('cart', []);
        return view('cart', compact('cart'));
    }
}
