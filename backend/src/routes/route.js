const express = require('express');
const TaskController = require('../controllers/TaskController');

const router = express.Router();

router.get('/', TaskController.listTasks);

router.get('/:id', TaskController.searchTaskById);

router.post('/', TaskController.createTask);

router.put('/:id', TaskController.updateTask);

module.exports = router; 