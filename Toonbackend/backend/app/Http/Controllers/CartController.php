<?php



namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Story;
use Illuminate\Http\Request;

class CartController extends Controller
{
    private function cartForUser($userId): Cart
    {
        if (!$userId) {
        // This prevents the "null" database error
        throw new \Exception("No authenticated user! Debug info needed.");
    }
    return Cart::firstOrCreate(['user_id' => $userId]);
    }

    private function customizationHash($customization): string
    {
        if (!$customization) return '';
        // stable hash
        return hash('sha256', json_encode($customization, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    public function getCart(Request $request)
    {
        $cart = $this->cartForUser($request->user()->id);

        $items = CartItem::with('story')
            ->where('cart_id', $cart->id)
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id, // ✅ what your React uses
                    'story_id' => $item->story_id,
                    'title' => $item->story?->title ?? 'Story',
                    'price' => (float) ($item->story?->price ?? 0),
                    'quantity' => (int) $item->quantity,
                    'cover' => $item->story?->cover_image ? asset($item->story->cover_image) : null,
                    'customization' => $item->customization,
                ];
            });

        $subtotal = $items->reduce(fn($sum, $i) => $sum + ($i['price'] * $i['quantity']), 0);
        $shipping = $items->count() > 0 ? 4.99 : 0;
        $total = $subtotal + $shipping;

        return response()->json([
            'items' => $items,
            'subtotal' => round($subtotal, 2),
            'shipping' => round($shipping, 2),
            'total' => round($total, 2),
        ]);
    }

    public function add(Request $request)
    {
        $data = $request->validate([
            'story_id' => 'required|integer|exists:stories,story_id',
            'quantity' => 'nullable|integer|min:1',
            'customization' => 'nullable|array',
        ]);

        $cart = $this->cartForUser($request->user()->id);
        $qty = $data['quantity'] ?? 1;
        $custom = $data['customization'] ?? null;
        $hash = $this->customizationHash($custom);

        $item = CartItem::where('cart_id', $cart->id)
            ->where('story_id', $data['story_id'])
            ->where('customization_hash', $hash)
            ->first();

        if ($item) {
            $item->quantity += $qty;
            $item->save();
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'story_id' => $data['story_id'],
                'quantity' => $qty,
                'customization' => $custom,
                'customization_hash' => $hash,
            ]);
        }

        return $this->getCart($request);
    }

    public function updateQuantity(Request $request, $id)
    {
        $data = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cart = $this->cartForUser($request->user()->id);

        $item = CartItem::where('cart_id', $cart->id)->where('id', $id)->firstOrFail();
        $item->quantity = $data['quantity'];
        $item->save();

        return $this->getCart($request);
    }

    public function remove(Request $request, $id)
    {
        $cart = $this->cartForUser($request->user()->id);

        CartItem::where('cart_id', $cart->id)->where('id', $id)->delete();

        return $this->getCart($request);
    }

    public function clear(Request $request)
    {
        $cart = $this->cartForUser($request->user()->id);
        CartItem::where('cart_id', $cart->id)->delete();
        return $this->getCart($request);
    }
}