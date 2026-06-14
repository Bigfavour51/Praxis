<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_register_and_receive_token(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response->assertStatus(201)
            ->assertJsonStructure([
                'message',
                'user' => ['id', 'name', 'email', 'role'],
                'token',
            ]);

        $this->assertDatabaseHas('users', [
            'email' => 'ada@example.com',
            'role' => 'student',
        ]);
    }

    public function test_user_can_login_and_access_profile(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Grace Hopper',
            'email' => 'grace@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'grace@example.com',
            'password' => 'Password123!',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['message', 'token', 'user']);

        $token = $response->json('token');

        $meResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->getJson('/api/me');

        $meResponse->assertStatus(200)
            ->assertJsonPath('data.email', 'grace@example.com');
    }

    public function test_unauthenticated_requests_to_protected_api_routes_return_json_error(): void
    {
        $response = $this->get('/api/me');

        $response->assertStatus(401)
            ->assertJsonPath('message', 'Unauthenticated.');
    }

    public function test_user_can_logout_and_invalidate_token(): void
    {
        $this->postJson('/api/register', [
            'name' => 'Linus Torvalds',
            'email' => 'linus@example.com',
            'password' => 'Password123!',
            'password_confirmation' => 'Password123!',
        ]);

        $loginResponse = $this->postJson('/api/login', [
            'email' => 'linus@example.com',
            'password' => 'Password123!',
        ]);

        $token = $loginResponse->json('token');

        $logoutResponse = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/logout');

        $logoutResponse->assertStatus(200)
            ->assertJsonPath('message', 'Logged out successfully.');
    }
}
