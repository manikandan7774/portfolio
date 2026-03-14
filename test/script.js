document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');
    const emptyState = document.getElementById('empty-state');
    const tasksLeftSpan = document.getElementById('tasks-left');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clear-completed');

    // Progress Bar Elements
    const progressText = document.getElementById('progress-text');
    const progressCount = document.getElementById('progress-count');
    const progressFill = document.getElementById('progress-fill');

    // State
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    let currentFilter = 'all';

    // Initial render
    renderTodos();

    // Event Listeners
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (text) {
            addTodo(text);
            input.value = '';
        }
    });

    todoList.addEventListener('click', (e) => {
        // Handle delete
        const deleteBtn = e.target.closest('.delete-btn');
        if (deleteBtn) {
            const li = deleteBtn.closest('.todo-item');
            const id = parseInt(li.dataset.id);

            // Add animation class
            li.classList.add('deleting');

            // Wait for animation to finish before removing from DOM/state
            setTimeout(() => {
                deleteTodo(id);
            }, 300);
            return;
        }

        // Handle toggle complete (click anywhere on item except delete btn)
        const todoItem = e.target.closest('.todo-item');
        if (todoItem) {
            const id = parseInt(todoItem.dataset.id);
            toggleTodo(id);
        }
    });

    // Filter Listeners
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Set filter & re-render
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });

    clearCompletedBtn.addEventListener('click', () => {
        todos = todos.filter(todo => !todo.completed);
        saveTodos();
        renderTodos();
    });

    // Functions
    function addTodo(text) {
        const newTodo = {
            id: Date.now(),
            text,
            completed: false
        };
        todos.unshift(newTodo); // Add to beginning
        saveTodos();
        renderTodos();
    }

    function toggleTodo(id) {
        todos = todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveTodos();
        renderTodos();
    }

    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
    }

    function saveTodos() {
        localStorage.setItem('todos', JSON.stringify(todos));
        updateStats();
    }

    function updateStats() {
        const totalTodos = todos.length;
        const completedTodos = todos.filter(t => t.completed).length;
        const activeTodos = totalTodos - completedTodos;

        // Progress Calculations
        let progressPercentage = 0;
        if (totalTodos > 0) {
            progressPercentage = Math.round((completedTodos / totalTodos) * 100);
        }

        // Update Progress UI
        progressText.textContent = `${progressPercentage}% Done`;
        progressCount.textContent = `${completedTodos}/${totalTodos}`;
        progressFill.style.width = `${progressPercentage}%`;

        tasksLeftSpan.textContent = `${activeTodos} task${activeTodos !== 1 ? 's' : ''} left`;

        // Show/hide clear button
        clearCompletedBtn.style.opacity = completedTodos > 0 ? '1' : '0';
        clearCompletedBtn.style.pointerEvents = completedTodos > 0 ? 'auto' : 'none';

        // Toggle empty state
        const filteredTodos = getFilteredTodos();
        if (filteredTodos.length === 0) {
            todoList.style.display = 'none';
            emptyState.classList.add('active');
        } else {
            todoList.style.display = 'flex';
            emptyState.classList.remove('active');
        }
    }

    function getFilteredTodos() {
        if (currentFilter === 'active') {
            return todos.filter(t => !t.completed);
        }
        if (currentFilter === 'completed') {
            return todos.filter(t => t.completed);
        }
        return todos;
    }

    function renderTodos() {
        const filteredTodos = getFilteredTodos();
        todoList.innerHTML = '';

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.dataset.id = todo.id;

            // HTML Structure for each item
            li.innerHTML = `
                <div class="todo-content">
                    <div class="checkbox-container">
                        <svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <span class="todo-text">${escapeHTML(todo.text)}</span>
                </div>
                <button class="delete-btn" aria-label="Delete task">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            todoList.appendChild(li);
        });

        updateStats();
    }

    // Utility to prevent XSS
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});
