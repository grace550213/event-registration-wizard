const PERKS = {
  ALL_SESSIONS: 'ticket.perks.allSessions',
  KEYNOTE_ACCESS: 'ticket.perks.keynoteAccess',
  LUNCH_INCLUDED: 'ticket.perks.lunchIncluded',
  VIP_LOUNGE: 'ticket.perks.vipLounge',
  SPEAKER_MEET_GREET: 'ticket.perks.speakerMeetGreet',
  WORKSHOP_DISCOUNT: 'ticket.perks.workshopDiscount',
}
export const event = {
  id: 'evt-2028-webdev',
  name: 'WebDev Summit 2028',
  description: 'A two-day conference for web developers featuring talks on frontend, backend, and DevOps. Join industry leaders for in-depth sessions, hands-on workshops, and networking opportunities.',
  dates: ['2028-11-15', '2028-11-16'],
  venue: {
    name: 'Grand Tech Convention Center',
    address: '1234 Innovation Blvd, San Francisco, CA 94105',
  },
  ticketTypes: [
    {
      id: 'general',
      name: 'ticket.general',
      price: 299,
      description: 'ticket.description.general',
      perks: [PERKS.ALL_SESSIONS, PERKS.KEYNOTE_ACCESS, PERKS.LUNCH_INCLUDED],
    },
    {
      id: 'vip',
      name: 'ticket.vip',
      price: 599,
      description: 'ticket.description.vip',
      perks: [PERKS.ALL_SESSIONS, PERKS.KEYNOTE_ACCESS, PERKS.LUNCH_INCLUDED, PERKS.VIP_LOUNGE, PERKS.SPEAKER_MEET_GREET, PERKS.WORKSHOP_DISCOUNT],
    },
    {
      id: 'student',
      name: 'ticket.student',
      price: 99,
      description: 'ticket.description.student',
      perks: [PERKS.ALL_SESSIONS, PERKS.KEYNOTE_ACCESS],
    },
  ],
}
