// display.js
// Functions that turn task data into text for the terminal.

// TODO Checkpoint 4: require the fs and path modules, then build
//   headerPath with path.join(__dirname, 'header.txt').
//   Do not use process.cwd(). (Chapter 1 explains why.)

// TODO Checkpoint 4: write getHeader(), which reads header.txt with
//   fs.readFileSync(headerPath, 'utf8') and returns the text trimmed.

// TODO Checkpoint 3: write formatTask(task, number), which returns a line like
//   1. [ ] Read Chapter 1
//   2. [x] Install Node with nvm

// TODO Checkpoint 3: write printList(tasks), which prints:
//   the header (Checkpoint 4; print "=== My Task List ===" until then),
//   one formatted line per task,
//   and a final line like: Total: 3 tasks (1 done)
//   If the list is empty, print "(no tasks yet)" instead of the lines and total.

// TODO Checkpoint 3: export formatTask and printList with module.exports.
