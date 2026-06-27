<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    // صفحة التسجيل
    public function showRegister()
    {
        return view('auth.register');
    }

    // تسجيل مستخدم جديد
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $user = User::create([
            'name' => $request->name, // الاسم المستخدم في تسجيل الدخول
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

       Auth::login($user);

        return response()->json(['user'=>$user],201);
    }

  
    // تسجيل الدخول
 public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    if (Auth::attempt($request->only('email', 'password'))) {
        $request->session()->regenerate();
        return response()->json(['user' => $request->user()], 200);
    }

    // ✅ API response (NO redirect)
    return response()->json([
        'message' => 'Email or password is incorrect.'
    ], 401);
}

  public function me(Request $request)
    {
        return response()->json(['user' => $request->user()]);
    }
    // تسجيل الخروج
    public function logout(Request $request)
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        
        return response()->json(['message'=>'Logged Out']);
    }
}
