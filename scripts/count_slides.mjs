// Print the slide counts and minutes for the README table.
// Run from the repository root with Node 22 or later:
//     node scripts/count_slides.mjs
import { appendix, cover, habits, recap } from '../frontend/src/data/frame.js';
import { modules } from '../frontend/src/data/modules.js';
import {
    addMinutes,
    listAppendixSlides,
    listCoreSlides,
} from '../frontend/src/utils/timing.js';

const rows = [
    ['Opening', [cover, habits], []],
    ...modules.map((module, index) => [
        `${index + 1}. ${module.shortTitle}`,
        listCoreSlides(module),
        listAppendixSlides(module),
    ]),
    ['Recap', [recap], []],
    ['Appendix divider', [], [appendix]],
];
const allCore = rows.flatMap(row => row[1]);
const allAppendix = rows.flatMap(row => row[2]);

console.log('| Section | Core | Appendix | Total | Core minutes |');
console.log('| --- | --- | --- | --- | --- |');
rows.push(['**Total**', allCore, allAppendix]);
rows.forEach(([name, core, extra]) => {
    const cells = [
        name,
        core.length,
        extra.length,
        core.length + extra.length,
        addMinutes(core),
    ];
    console.log(`| ${cells.join(' | ')} |`);
});
