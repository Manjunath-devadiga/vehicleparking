<template>
  <div class="layout-wrapper">
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg bg-primary navbar-dark px-4">
      <div
        class="container-fluid d-flex justify-content-between align-items-center"
      >
        <a class="navbar-brand fw-bold fs-3 text-uppercase">
          <span class="bg-white text-primary px-2 rounded">P</span>arking
          <span class="text-warning">App</span>
        </a>

        <div>
          <router-link to="/">
            <button class="btn btn-outline-light btn-sm mx-2">Login</button>
          </router-link>

          <router-link to="/register">
            <button class="btn btn-warning btn-sm text-dark mx-2">
              Register
            </button>
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Dynamic Page Content -->
    <div class="content">
      <router-view></router-view>
    </div>

    <!-- Sticky Footer -->
    <footer class="footer bg-primary text-white text-center py-2">
      Designed & Developed by Admin
    </footer>
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
/* Make wrapper full height & flex */
.layout-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* Full page height */
}

/* This pushes footer to bottom */
.content {
  flex: 1;
}

/* Footer always stays at bottom */
.footer {
  margin-top: auto;
}
</style>
