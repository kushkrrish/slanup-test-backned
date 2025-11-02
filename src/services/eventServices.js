const eventRepo=require('../repositiory/eventRepo');

async function createEvent(eventData) {
    try {
        const event = await eventRepo.createEvent(eventData);
        return event;
    } catch (error) {
        throw error
    }
}

async function getAllEvents() {
    try {
        const events = await eventRepo.getAllEvents();
        return events;
    } catch (error) {
        throw error;
    }

}

async function getEventById(eventId) {
    try {
        const event = await eventRepo.getEventById(eventId);
        return event;
    } catch (error) {
        throw error;
    }
}

module.exports = {
    createEvent,
    getAllEvents,
    getEventById
};