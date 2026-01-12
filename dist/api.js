var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { addTaskToDOM, saveTasks } from './tasks.js';
export function fetchInitialTasks() {
    return __awaiter(this, void 0, void 0, function* () {
        const errormsg = document.createElement('p');
        try {
            const response = yield fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
            const data = yield response.json();
            data.forEach(item => {
                addTaskToDOM(item.title);
            });
            saveTasks();
        }
        catch (error) {
            console.error('Erreur lors de la récupération des tâches initiales:', error);
            errormsg.textContent = "Impossible de charger les tâches initiales.";
            const container = document.querySelector('.container');
            if (container) {
                container.appendChild(errormsg);
            }
        }
    });
}
//# sourceMappingURL=api.js.map