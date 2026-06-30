<template>
  <section class="panel profile-panel">
    <div class="section-header">
      <div>
        <p class="eyebrow">Profile</p>
        <h2>{{ user.name }}</h2>
      </div>
    </div>

    <div class="profile-card">
      <div class="profile-summary">
        <div class="avatar">{{ user.avatar }}</div>
        <div>
          <p class="muted">Role</p>
          <p>{{ user.role }}</p>
          <p class="muted">Faculty</p>
          <p>{{ user.faculty }}</p>
        </div>
      </div>
      <div class="profile-metrics">
        <article>
          <strong>4.8</strong>
          <span>Average rating</span>
        </article>
        <article>
          <strong>8</strong>
          <span>Sessions booked</span>
        </article>
        <article>
          <strong>10%</strong>
          <span>Platform fee</span>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAppStore } from '../stores/useAppStore'
const store = useAppStore()
const user = store.user
</script>
