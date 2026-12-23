import { showModules } from '../components/moduleList.js';
import { setUpPractice } from '../components/practice.js';
import { setUpThemeToggle } from '../components/themeToggle.js';
import { modules } from '../data/modules.js';

setUpThemeToggle(document.querySelector('.theme-toggle'));
showModules(document.querySelector('#module-list'), modules);
setUpPractice(document.querySelector('#practice'));
