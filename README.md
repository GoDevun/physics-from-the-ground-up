# Physics from the ground up

I worked on this privately for a long time before putting it on GitHub, so the commit history starts with the finished course.
An interactive physics course: 7 subjects, 42 lessons, each with a simulation, a diagram and a 3-question quiz. Plain HTML, CSS and JavaScript, no frameworks and nothing to install.

## Run it

1. Open this folder in VS Code (File > Open Folder).
2. Easiest: install the "Live Server" extension, right-click index.html and pick "Open with Live Server".
3. Or just double-click index.html to open it in your browser.

## Where things are

- index.html: the page shell and all the CSS styles.
- js/core.js: shared drawing helpers (arrows, labels, graphs) and the lesson registry.
- js/mech.js, waves.js, heat.js, em.js, optics.js, modern.js, quantum.js: one file per subject. Each lesson has its text, diagram, quiz and simulation together.
- js/app.js: the subject list, page layouts, quiz logic and the page router (the part after # in the address).
- img/: the subject illustrations.

## Adding a lesson

1. In a subject file, add an entry with title, lead, body, keys, diagTitle, diag, diagText, quiz and sim (copy an existing one).
2. Add its id to that subject's topics list in js/app.js.

Quiz scores are saved in the browser's localStorage under the key phys.v1.
