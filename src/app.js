// To-Do List Application
class TodoApp {
    constructor() {
        this.todos = [];
        this.filter = 'all';
        this.init();
    }

    init() {
        // 获取 DOM 元素
        this.input = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.todoCount = document.getElementById('todoCount');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        this.filterBtns = document.querySelectorAll('.filter-btn');

        // 绑定事件
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e));
        });

        // 从 localStorage 加载
        this.loadFromStorage();
        this.render();
    }

    addTodo() {
        const text = this.input.value.trim();
        if (!text) {
            alert('请输入任务内容！');
            return;
        }

        const todo = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.input.value = '';
        this.saveToStorage();
        this.render();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveToStorage();
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveToStorage();
        this.render();
    }

    setFilter(e) {
        this.filter = e.target.dataset.filter;
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === this.filter);
        });
        this.render();
    }

    getFilteredTodos() {
        switch (this.filter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const filteredTodos = this.getFilteredTodos();
        const activeCount = this.todos.filter(t => !t.completed).length;

        // 更新任务数量
        this.todoCount.textContent = `${activeCount} 个未完成任务`;

        // 渲染列表
        if (filteredTodos.length === 0) {
            this.todoList.innerHTML = `
                <div class="empty-message">
                    <p>${this.filter === 'all' ? '🎉 没有任务，添加一个吧！' : 
                         this.filter === 'active' ? '✅ 没有未完成的任务' : 
                         '📋 没有已完成的任务'}</p>
                </div>
            `;
        } else {
            this.todoList.innerHTML = filteredTodos.map(todo => `
                <li class="todo-item ${todo.completed ? 'completed' : ''}">
                    <input type="checkbox" class="todo-checkbox" 
                           ${todo.completed ? 'checked' : ''}
                           onchange="app.toggleTodo(${todo.id})">
                    <span class="todo-text">${this.escapeHtml(todo.text)}</span>
                    <button class="delete-btn" onclick="app.deleteTodo(${todo.id})">
                        🗑️ 删除
                    </button>
                </li>
            `).join('');
        }

        // 更新清除按钮状态
        this.clearCompletedBtn.style.display = 
            this.todos.some(t => t.completed) ? 'block' : 'none';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadFromStorage() {
        const stored = localStorage.getItem('todos');
        if (stored) {
            this.todos = JSON.parse(stored);
        }
    }
}

// 初始化应用
const app = new TodoApp();
