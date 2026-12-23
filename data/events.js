// Shows that don't come from the Command Center, plus a backup. See js/shows-source.js.
//
// A Change of Plans shows come live from the Command Center (A Change of Plans > Gigs > Website > Publish).
// The A Change of Plans entries below are a backup copied from it on 2026-12-23. They only appear if the
// live schedule can't be reached, so there is no need to edit them for each gig.
//
// To list a show the Command Center doesn't have, such as a solo date, add an entry with a different
// performer, for example performer: "Devin Frank". Those are always listed. Optional fields:
// city, description, ticketsUrl, venueUrl.
const events = [
  { date: "2026-12-24", time: "6:30 PM - 7:30 PM", venue: "Christmas Eve at Stony Ridge UMC", eventType: "church", performer: "A Change of Plans" },
  { date: "2026-12-26", time: "6:00 PM - 9:00 PM", venue: "The Mockingbird", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-01-03", time: "9:30 AM - 10:30 AM", venue: "St. John Evangelical Lutheran Church - Oak Harbor", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-01-15", time: "6:00 PM - 9:00 PM", venue: "The Mockingbird", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-01-17", time: "9:30 AM - 10:30 AM", venue: "Oak Harbor United Methodist Church", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-01-24", time: "10:30 AM - 11:30 AM", venue: "Elmore Church of God", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-01-29", time: "6:00 PM - 9:00 PM", venue: "Perfect Imperfections", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-02-19", time: "6:00 PM - 9:00 PM", venue: "The Mockingbird", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-02-20", time: "6:00 PM - 9:00 PM", venue: "Oak Harbor Rotary Club Annual Reverse Raffle", eventType: "community", description: "Open to the public. Tickets must be purchased in advance.", performer: "A Change of Plans" },
  { date: "2027-02-26", time: "6:00 PM - 9:00 PM", venue: "Oak Harbor Golf Course", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-02-28", time: "10:30 AM - 11:30 AM", venue: "Elmore Church of God", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-03-14", time: "9:30 AM - 10:30 AM", venue: "Oak Harbor United Methodist Church", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-03-19", time: "6:00 PM - 9:00 PM", venue: "The Mockingbird", eventType: "venue", performer: "A Change of Plans" },
  { date: "2027-03-21", time: "10:00 AM - 11:00 AM", venue: "St. John's United Church of Christ", eventType: "church", performer: "A Change of Plans" },
  { date: "2027-03-28", time: "9:30 AM - 10:30 AM", venue: "Oak Harbor United Methodist Church", eventType: "church", performer: "A Change of Plans" }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = events;
}
