// tasks.js
// A command-line task list.
//
// Usage (when you're done):
//   node tasks.js list
//   node tasks.js add "Task title"

// TODO Checkpoint 3: require your display module here.

const tasks = [
  { title: 'Read Chapter 1', done: false },
  { title: 'Install Node with nvm', done: true },
  { title: 'Set up the course repo', done: false }
];

// TODO Checkpoint 1: print process.argv to see what Node gives you.
//   Then store the command (index 2) and the title (index 3) in variables.

// TODO Checkpoint 1: write a function named showUsage() that prints:
//   Usage:
//     node tasks.js list
//     node tasks.js add "Task title"

// TODO Checkpoint 2: write a function named addTask(title) that pushes
//   a new task object { title: title, done: false } onto the tasks array
//   and prints "Added: <title>".

// TODO Checkpoints 1 and 2: write a function named main() that chooses what
//   to do based on the command:
//     no command      -> showUsage()
//     "list"          -> print the list
//     "add"           -> addTask(title), then print the list
//                        (if the title is missing, print a helpful message
//                         and set process.exitCode = 1)
//     anything else   -> print "Unknown command: <command>", showUsage(),
//                        and set process.exitCode = 1
//   Then call main() at the bottom of the file.
