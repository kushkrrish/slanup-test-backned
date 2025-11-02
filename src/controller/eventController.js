const eventService = require('../services/eventServices');

async function createEvent(req, res) {
    try {
        const eventData = req.body;
        const event = await eventService.createEvent(eventData);
        res.status(201).json(event);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Failed to create event' });
    }
}

async function getAllEvents(req, res) {
    try {
        const events = await eventService.getAllEvents();
        res.status(200).json(events);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Failed to fetch events' });
    }
}
async function getEventById(req, res) {
    try {
        const eventId = req.params.id;
        const event = await eventService.getEventById(eventId);
        if (event) {
            res.status(200).json(event);
        } else {
           
            res.status(404).json({ error: 'Event not found' });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Failed to fetch event' });
    }
}

module.exports = {
    createEvent,
    getAllEvents,
    getEventById
};