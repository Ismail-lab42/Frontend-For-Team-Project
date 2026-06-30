<template>
  <section class="panel booking-panel">
    <div class="section-header">
      <div>
        <p class="eyebrow">Booking</p>
        <h2>Reserve a session</h2>
      </div>
    </div>

    <div class="booking-grid">
      <div class="booking-form">
        <label>
          Select tutor
          <select @change="selectTutor($event.target.value)">
            <option value="">Choose a tutor</option>
            <option v-for="tutor in tutors" :key="tutor.id" :value="tutor.id">
              {{ tutor.name }} — {{ tutor.skill }}
            </option>
          </select>
        </label>

        <label>
          Date
          <input type="date" v-model="booking.date" />
        </label>

        <label>
          Time
          <input type="time" v-model="booking.time" />
        </label>

        <label>
          Topic
          <input type="text" v-model="booking.topic" placeholder="e.g. Calculus review" />
        </label>

        <button class="button solid" @click="confirmBooking">Confirm booking</button>
      </div>

      <aside class="booking-status">
        <h3>Booking summary</h3>
        <p class="summary-row">
          <strong>Selected tutor</strong>
          <span>{{ booking.tutor?.name || 'None' }}</span>
        </p>
        <p class="summary-row">
          <strong>Date</strong>
          <span>{{ booking.date || 'Not set' }}</span>
        </p>
        <p class="summary-row">
          <strong>Time</strong>
          <span>{{ booking.time || 'Not set' }}</span>
        </p>
        <p class="summary-row">
          <strong>Topic</strong>
          <span>{{ booking.topic || 'Not set' }}</span>
        </p>
        <p class="booking-status-note">{{ booking.status }}</p>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../stores/useAppStore'

const store = useAppStore()
const tutors = computed(() => store.tutors)
const booking = computed(() => store.booking)

function selectTutor(id) {
  store.selectTutor(id)
}

function confirmBooking() {
  store.confirmBooking()
}
</script>
