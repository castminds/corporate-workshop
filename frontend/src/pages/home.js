import { showModules } from '../components/moduleList.js';
import { setUpPractice } from '../components/practice.js';
import { setUpSectionNav } from '../components/sectionNav.js';
import { setUpThemeToggle } from '../components/themeToggle.js';
import { showTimeChart } from '../components/timeChart.js';
import { cover, habits, recap } from '../data/frame.js';
import { modules } from '../data/modules.js';

setUpThemeToggle(document.querySelector('.theme-toggle'));
showTimeChart(document.querySelector('#time-chart'), modules, {
    opening: [cover, habits],
    closing: [recap],
});
showModules(document.querySelector('#module-list'), modules);
setUpPractice(document.querySelector('#practice'));
setUpSectionNav(document.querySelector('.site-nav'));
