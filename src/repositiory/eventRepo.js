const eventModel = require('../models/eventSchema');

class EventRepository {
    async createEvent(eventData) {
        const event =await eventModel.create(eventData);
        return event;
    }
    async getAllEvents() {
        const events = await eventModel.find();
        return events;
    }
    async getEventById(eventId) {
        const event = await eventModel.findById(eventId);
        return event;
    }
}
module.exports = new EventRepository();

