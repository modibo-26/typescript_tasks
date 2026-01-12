import { addTaskToDOM, saveTasks } from './tasks.js';
export async function fetchInitialTasks(): Promise<void> {
    const errormsg = document.createElement('p');
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        const data = await response.json() as { title: string }[];
        data.forEach(item => {
            addTaskToDOM(item.title);
        });
        saveTasks();
    } catch (error) {
        console.error('Erreur lors de la récupération des tâches initiales:', error);
        errormsg.textContent = "Impossible de charger les tâches initiales.";
        const container =  document.querySelector('.container')
        if(container){
            container.appendChild(errormsg);
        }
        
    }
}