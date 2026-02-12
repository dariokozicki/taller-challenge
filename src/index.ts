type Task = {
  id: string;

  name: string;

  dependencies: string[]; // IDs of tasks that must be completed before this one
};

type BlockedInfo = {
  taskId: string;

  taskName: string;

  missingDependencies: string[]; // IDs of dependencies not yet completed
};

const tasks: Task[] = [
  { id: "t1", name: "Setup DB", dependencies: [] },

  { id: "t2", name: "Build API", dependencies: ["t1"] },

  { id: "t3", name: "Auth Module", dependencies: ["t1"] },

  { id: "t4", name: "Build Frontend", dependencies: ["t2", "t3"] },

  { id: "t5", name: "Write Tests", dependencies: ["t4"] },

  { id: "t6", name: "Deploy", dependencies: ["t4", "t5"] },
];

// Circular Dependency Case
const cyclicTasks: Task[] = [
  { id: "a", name: "Task A", dependencies: ["c"] },

  { id: "b", name: "Task B", dependencies: ["a"] },

  { id: "c", name: "Task C", dependencies: ["b"] },
];

// Returns an array of task IDs in a valid execution order (all dependencies of a task appear before it).
// If multiple valid orders exist, any one is acceptable.
function resolveOrder(tasks: Task[]): string[] {
  const orderedTasks = [...tasks].sort((a, b) =>
    a.dependencies.includes(b.id) ||
    a.dependencies.some((dependency) => b.dependencies.includes(dependency))
      ? 1
      : -1,
  );

  if (
    orderedTasks.some((task, index) =>
      orderedTasks
        .slice(0, index)
        .some((t) => t.dependencies.includes(task.id)),
    )
  ) {
    throw new Error("Circular dependency detected");
  }

  return orderedTasks.map((task) => task.id);
}

console.log(resolveOrder(tasks));

// console.log(resolveOrder(cyclicTasks)); // → throws Error("Circular dependency detected")

// Given the same task list and a set of already-completed task IDs, return an array
// describing each blocked task (not yet completed and still has unmet dependencies), including which dependencies are still missing.
function getBlockedTasks(tasks: Task[], completedIds: string[]): BlockedInfo[] {
  return tasks
    .filter(
      (task) =>
        !completedIds.includes(task.id) &&
        task.dependencies.some(
          (dependency) => !completedIds.includes(dependency),
        ),
    )
    .map((task) => ({
      taskId: task.id,
      taskName: task.name,
      missingDependencies: task.dependencies.filter(
        (dependency) => !completedIds.includes(dependency),
      ),
    }));
}

console.log(getBlockedTasks(tasks, ["t1", "t2"]));

// If given more time I'd use jest to assert the results of the functions.
