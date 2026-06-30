<template>
  <section class="panel">
    <div class="section-header">
      <div>
        <p class="eyebrow">Tutors</p>
        <h2>Available student tutors</h2>
      </div>
    </div>

    <div class="grid-cards">
      <article v-for="tutor in tutors" :key="tutor.id" class="card tutor-card">
        <div>
          <p class="tutor-skill">{{ tutor.skill }}</p>
          <h3>{{ tutor.name }}</h3>
          <p class="tutor-meta">{{ tutor.availability }}</p>
        </div>
        <div class="tutor-footer">
          <span class="pill">${{ tutor.rate }}/hr</span>
          <span class="pill">⭐ {{ tutor.rating }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useAppStore } from '../stores/useAppStore'
const store = useAppStore()
const tutors = store.tutors
</script>
