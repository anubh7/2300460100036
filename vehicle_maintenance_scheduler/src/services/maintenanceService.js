const tasks = [
  {
    id: '1',
    vehicleId: 'V001',
    description: 'Oil change',
    dueDate: '2026-07-01',
    completed: false,
  },
  {
    id: '2',
    vehicleId: 'V002',
    description: 'Brake inspection',
    dueDate: '2026-07-10',
    completed: false,
  },
];
let nextId = 3;

const findIndex = (id) => tasks.findIndex((task) => task.id === id);

export const maintenanceService = {
  getAll: () => [...tasks],
  getById: (id) => tasks.find((task) => task.id === id) ?? null,
  create: ({ vehicleId, description, dueDate, completed }) => {
    const task = {
      id: String(nextId++),
      vehicleId,
      description,
      dueDate,
      completed: Boolean(completed),
    };
    tasks.push(task);
    return task;
  },
  update: (id, changes) => {
    const index = findIndex(id);
    if (index === -1) {
      return null;
    }
    tasks[index] = {
      ...tasks[index],
      ...changes,
      completed: changes.completed !== undefined ? Boolean(changes.completed) : tasks[index].completed,
    };
    return tasks[index];
  },
  remove: (id) => {
    const index = findIndex(id);
    if (index === -1) {
      return false;
    }
    tasks.splice(index, 1);
    return true;
  },
};
