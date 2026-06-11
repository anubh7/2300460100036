import { maintenanceService } from '../services/maintenanceService.js';

export const listMaintenanceTasks = (req, res) => {
  const tasks = maintenanceService.getAll();
  res.json({ tasks, count: tasks.length });
};

export const getMaintenanceTask = (req, res) => {
  const task = maintenanceService.getById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Maintenance task not found' });
  }
  res.json(task);
};

export const createMaintenanceTask = (req, res) => {
  const { vehicleId, description, dueDate, completed = false } = req.body;
  if (!vehicleId || !description || !dueDate) {
    return res.status(400).json({ error: 'vehicleId, description, and dueDate are required' });
  }

  const task = maintenanceService.create({ vehicleId, description, dueDate, completed });
  res.status(201).json(task);
};

export const updateMaintenanceTask = (req, res) => {
  const changes = req.body;
  const task = maintenanceService.update(req.params.id, changes);
  if (!task) {
    return res.status(404).json({ error: 'Maintenance task not found' });
  }
  res.json(task);
};

export const deleteMaintenanceTask = (req, res) => {
  const success = maintenanceService.remove(req.params.id);
  if (!success) {
    return res.status(404).json({ error: 'Maintenance task not found' });
  }
  res.status(204).send();
};
