Code Challenge: Task Dependency Resolver
Sr. Fullstack Engineer (Frontend-Oriented)
Time limit: 30 minutes | Language: TypeScript (preferred) or JavaScript

Context
You are building a project management tool where tasks can depend on other tasks. Before rendering a task board, the system needs to determine a valid execution order for all tasks. If circular dependencies exist, the system must detect and report them.

Problem
Given a list of tasks, each with an id, a name, and a list of dependencies (IDs of tasks that must be completed first), implement two functions:

Function 1: resolveOrder(tasks: Task[]): string[]
Returns an array of task IDs in a valid execution order (all dependencies of a task appear before it). If multiple valid orders exist, any one is acceptable.

If a circular dependency is detected, throw an error with the message: "Circular dependency detected".

Function 2: getBlockedTasks(tasks: Task[], completedIds: string[]): BlockedInfo[]
Given the same task list and a set of already-completed task IDs, return an array describing each blocked task (not yet completed and still has unmet dependencies), including which dependencies are still missing.

Types
interface Task {

id: string;

name: string;

dependencies: string[]; // IDs of tasks that must be completed before this one

}

interface BlockedInfo {

taskId: string;

taskName: string;

missingDependencies: string[]; // IDs of dependencies not yet completed

}

Examples
Input
const tasks: Task[] = [

{ id: "t1", name: "Setup DB", dependencies: [] },

{ id: "t2", name: "Build API", dependencies: ["t1"] },

{ id: "t3", name: "Auth Module", dependencies: ["t1"] },

{ id: "t4", name: "Build Frontend", dependencies: ["t2", "t3"] },

{ id: "t5", name: "Write Tests", dependencies: ["t4"] },

{ id: "t6", name: "Deploy", dependencies: ["t4", "t5"] },

];

Expected Output — resolveOrder(tasks)
["t1", "t2", "t3", "t4", "t5", "t6"]

// or ["t1", "t3", "t2", "t4", "t5", "t6"] — both are valid

Expected Output — getBlockedTasks(tasks, ["t1", "t2"])
[

{ taskId: "t4", taskName: "Build Frontend", missingDependencies: ["t3"] },

{ taskId: "t5", taskName: "Write Tests", missingDependencies: ["t4"] },

{ taskId: "t6", taskName: "Deploy", missingDependencies: ["t4", "t5"] },

]

// Note: t3 is NOT blocked (its only dependency t1 is completed)

Circular Dependency Case
const cyclicTasks: Task[] = [

{ id: "a", name: "Task A", dependencies: ["c"] },

{ id: "b", name: "Task B", dependencies: ["a"] },

{ id: "c", name: "Task C", dependencies: ["b"] },

];

resolveOrder(cyclicTasks); // → throws Error("Circular dependency detected")
