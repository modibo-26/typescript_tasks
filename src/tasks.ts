export function saveTasks(): void{
    const tasks: string[] = [];
    document.querySelectorAll('#taskList li').forEach(li => {
        if(li.firstChild?.textContent){ 
            tasks.push(li.firstChild.textContent);
        }
    });
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
}

export function loadTasks(): void {
    const local = localStorage.getItem('tasks')
    if(local) {
        const tasks: string[] = JSON.parse(local) || [];
        tasks.forEach(task => {
            addTaskToDOM(task);
        });
    }
}

export function addTaskToDOM(task: string): void {
    const li = document.createElement('li');
    li.textContent = task;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.addEventListener('click', function() {
        li.remove();
        saveTasks();
    });

    li.appendChild(deleteBtn);
    const taskList =  document.getElementById('taskList');
    if(taskList) {
        taskList.appendChild(li);
    }
}