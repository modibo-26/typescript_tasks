export function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        var _a;
        if ((_a = li.firstChild) === null || _a === void 0 ? void 0 : _a.textContent) {
            tasks.push(li.firstChild.textContent);
        }
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
export function loadTasks() {
    const local = localStorage.getItem('tasks');
    if (local) {
        const tasks = JSON.parse(local) || [];
        tasks.forEach(task => {
            addTaskToDOM(task);
        });
    }
}
export function addTaskToDOM(task) {
    const li = document.createElement('li');
    li.textContent = task;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.addEventListener('click', function () {
        li.remove();
        saveTasks();
    });
    li.appendChild(deleteBtn);
    const taskList = document.getElementById('taskList');
    if (taskList) {
        taskList.appendChild(li);
    }
}
//# sourceMappingURL=tasks.js.map