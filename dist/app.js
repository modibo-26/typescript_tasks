import { addTaskToDOM, saveTasks, loadTasks } from './tasks.js';
import { fetchInitialTasks } from './api.js';
document.addEventListener('DOMContentLoaded', function () {
    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    // const taskList: HTMLElement = document.getElementById('taskList');
    if (taskForm && taskInput) {
        taskForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const task = taskInput.value.trim();
            if (task) {
                addTaskToDOM(task);
                taskInput.value = '';
                saveTasks();
            }
        });
    }
    fetchInitialTasks();
    loadTasks();
});
//# sourceMappingURL=app.js.map