import { showModules } from '../components/moduleList.js';
import { setUpPractice } from '../components/practice.js';
import { modules } from '../data/modules.js';

showModules(document.querySelector('#module-list'), modules);
setUpPractice(document.querySelector('#practice'));
