<template>
  <div id="app">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">S</span>
        <div>
          <strong>SkillSwap</strong>
          <small>Peer tutoring marketplace</small>
        </div>
      </div>
      <nav class="nav-links">
        <RouterLink to="/" class="nav-link">Home</RouterLink>
        <RouterLink to="/tutors" class="nav-link">Tutors</RouterLink>
        <RouterLink to="/booking" class="nav-link">Book</RouterLink>
        <RouterLink to="/profile" class="nav-link">Profile</RouterLink>
      </nav>
    </header>

    <main class="page-shell">
      <router-view />
    </main>

    <footer class="footer">
      <p>Minimal SkillSwap frontend • UTM</p>
    </footer>
  </div>
</template>
