<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search', '');

        $tasks = Task::when($search, function ($query, $search) {
            $query->where('title', 'like', "%$search%");
        })->orderByDesc('created_at')->get();

        return Inertia::render('Tasks/Index', [
            'tasks' => $tasks,
            'search' => $search,
            'flash' => session('success') ? ['success' => session('success')] : [],
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
        ]);

        Task::create($data);

        return redirect()->back()->with('success', 'Task created successfully!');
    }

    public function update(Request $request, Task $task)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'completed' => 'boolean',
        ]);

        $task->update($data);

        return redirect()->back()->with('success', 'Task updated successfully!');
    }

    public function destroy(Task $task)
    {
        $task->delete();
        return redirect()->back()->with('success', 'Task deleted successfully!');
    }

    public function calendar()
{
    $tasks = Task::select('id', 'title', 'description', 'due_date')->get();

    return Inertia::render('Calendar', [
        'tasks' => $tasks,
    ]);
}
}
