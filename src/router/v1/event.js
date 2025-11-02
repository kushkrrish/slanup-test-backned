const express = require('express');
const router = express.Router();
const eventController = require('../../controller/eventController');
router.post('/create',eventController.createEvent);
router.get('/',eventController.getAllEvents);
router.get('/:id',eventController.getEventById);

module.exports = router;