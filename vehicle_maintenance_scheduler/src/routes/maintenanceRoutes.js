import express from 'express';
import {
  listMaintenanceTasks,
  getMaintenanceTask,
  createMaintenanceTask,
  updateMaintenanceTask,
  deleteMaintenanceTask,
} from '../controllers/maintenanceController.js';

const router = express.Router();

router.get('/', listMaintenanceTasks);
router.get('/:id', getMaintenanceTask);
router.post('/', createMaintenanceTask);
router.put('/:id', updateMaintenanceTask);
router.delete('/:id', deleteMaintenanceTask);

export default router;
