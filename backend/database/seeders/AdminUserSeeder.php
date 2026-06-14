<?php

namespace Database\Seeders;

use App\Models\Course;
use App\Models\Lesson;
use App\Models\Module;
use App\Models\Program;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::firstOrCreate(
            ['email' => 'admin@praxis.local'],
            [
                'name' => 'Praxis Admin',
                'password' => Hash::make('Password123!'),
                'role' => 'administrator',
                'is_active' => true,
            ]
        );

        $program = Program::firstOrCreate(
            ['slug' => 'industrial-automation'],
            [
                'name' => 'Industrial Automation Foundations',
                'description' => 'Hands-on vocational training for automation and control systems.',
                'is_active' => true,
            ]
        );

        $course = Course::firstOrCreate(
            ['slug' => 'electrical-safety-and-control'],
            [
                'program_id' => $program->id,
                'title' => 'Electrical Safety and Control',
                'description' => 'An introductory course covering safe practices and control principles.',
                'is_active' => true,
            ]
        );

        $module = Module::firstOrCreate(
            ['slug' => 'safety-and-setup'],
            [
                'course_id' => $course->id,
                'title' => 'Safety and Setup',
                'description' => 'Core safety procedures and equipment setup.',
                'order' => 1,
                'is_active' => true,
            ]
        );

        Lesson::firstOrCreate(
            ['slug' => 'intro-to-safe-work-practices'],
            [
                'module_id' => $module->id,
                'title' => 'Introduction to Safe Work Practices',
                'content' => 'This lesson introduces learners to procedural safety, PPE, and lockout procedures.',
                'order' => 1,
                'is_published' => true,
            ]
        );

        $this->command->info('Created Praxis admin account and starter course content.');
    }
}
