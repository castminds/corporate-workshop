import {
    addMinutes,
    describeMinutes,
    listCoreSlides,
} from '../utils/timing.js';

/** Return one module as a list item that links to its first slide. */
function renderModuleItem(module) {
    const minutes = addMinutes(listCoreSlides(module));
    return `
        <li>
            <h3><a href="deck.html#/${module.id}">${module.title}</a></h3>
            <p>${module.goal.objective}</p>
            <p class="time">${describeMinutes(minutes)}</p>
        </li>`;
}

/** Fill a list with every module in the workshop. */
export function showModules(list, modules) {
    list.innerHTML = modules.map(renderModuleItem).join('');
}
