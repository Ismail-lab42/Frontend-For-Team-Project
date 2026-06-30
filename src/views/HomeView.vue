<template>
  <section class="hero-card">
    <div class="hero-copy">
      <p class="eyebrow">Peer tutoring designed for students</p>
      <h1>SkillSwap</h1>
      <p class="hero-text">
        Find tutors, book sessions, and track earnings in a clean, student-first
        marketplace.
      </p>
      <div class="hero-actions">
        <RouterLink to="/tutors" class="button solid">Browse Tutors</RouterLink>
        <RouterLink to="/booking" class="button outline">Book a session</RouterLink>
      </div>
    </div>
    <div class="hero-side">
      <div class="stat-card">
        <span>3</span>
        <p>Featured tutors</p>
      </div>
      <div class="stat-card">
        <span>10+</span>
        <p>Skills available</p>
      </div>
      <div class="stat-card">
        <span>24/7</span>
        <p>Responsive layout</p>
      </div>
    </div>
  </section>

  <section class="info-row">
    <article>
      <h2>Why SkillSwap?</h2>
      <p>
        Built with student workflows in mind, SkillSwap connects learners with
        skilled peers for affordable sessions, quick discovery, and simple
        bookings.
      </p>
    </article>
    <article>
      <h2>Core features</h2>
      <ul>
        <li>Discover tutors by skill, faculty, rating, and availability</li>
        <li>Book a session in a few taps</li>
        <li>Manage your profile and session history</li>
      </ul>
    </article>
  </section>
</template>
