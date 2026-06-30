import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    user: {
      name: 'Alex',
      role: 'Learner',
      faculty: 'Engineering',
      avatar: 'A',
    },
    tutors: [
      {
        id: 't-01',
        name: 'Sara Lim',
        skill: 'Calculus & OOP',
        rate: 30,
        rating: 4.9,
        availability: 'Weekdays 4pm-8pm',
      },
      {
        id: 't-02',
        name: 'Han Lee',
        skill: 'Photoshop & UI Design',
        rate: 28,
        rating: 4.8,
        availability: 'Weekends 10am-2pm',
      },
      {
        id: 't-03',
        name: 'Mia Wong',
        skill: 'Public Speaking',
        rate: 22,
        rating: 4.7,
        availability: 'Monday & Thursday evenings',
      },
    ],
    booking: {
      tutor: null,
      date: '',
      time: '',
      topic: '',
      status: 'Ready to book',
    },
  }),
  actions: {
    selectTutor(tutorId) {
      this.booking.tutor = this.tutors.find((t) => t.id === tutorId) || null
      this.booking.status = 'Selected tutor'
    },
    updateBooking(fields) {
      Object.assign(this.booking, fields)
    },
    confirmBooking() {
      if (this.booking.tutor && this.booking.date && this.booking.time && this.booking.topic) {
        this.booking.status = 'Booking confirmed'
      }
    },
  },
})
