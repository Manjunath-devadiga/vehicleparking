<template>
  <div class="admin-layout">
    <!-- Top Navigation -->
    <nav class="tabs shadow-sm">
      <router-link to="/user/userhome" class="tab" active-class="active-tab">
        Home
      </router-link>

      <router-link
        to="/user/summarydashboard"
        class="tab"
        active-class="active-tab"
      >
        Summary
      </router-link>
    </nav>

    <!-- Render Child Pages -->
    <div class="content">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminLayout",
};
</script>

<style scoped>
.admin-layout {
  display: flex;
  flex-direction: column;
  background: #f5f7fb;
  min-height: 100vh;
  font-family: "Segoe UI", sans-serif;
}

/* Top Tabs */
.tabs {
  display: flex;
  gap: 15px;
  background: white;
  padding: 15px 25px;
  border-bottom: 1px solid #e6e6e6;
}

.tab {
  padding: 10px 22px;
  border-radius: 8px;
  font-weight: 600;
  background: #e9f0ff; /* Light blue */
  color: #333;
  text-decoration: none;
  transition: 0.25s;
}

.tab:hover {
  background: #d6e6ff; /* Slightly darker hover */
}

/* Active tab (Bootstrap Blue) */
.active-tab {
  background: #0d6efd;
  color: white;
}

.content {
  padding: 30px;
}
</style>
