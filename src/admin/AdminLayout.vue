<template>
  <div class="main-tabs">
    <!-- Top Tabs -->
    <div class="tabs shadow-sm">
      <router-link to="/admin/home" class="tab" active-class="active">Home</router-link>
      <router-link to="/admin/user-list" class="tab" active-class="active">User</router-link>
      <router-link to="/admin/summary" class="tab" active-class="active">Summary</router-link>
    </div>

    <!-- Page Content -->
    <div class="content bg-white shadow-sm rounded mt-3 p-3">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.main-tabs {
  font-family: "Segoe UI", sans-serif;
}

/* Tab Bar */
.tabs {
  display: flex;
  gap: 12px;
  background: white;
  padding: 12px 20px;
  border-radius: 8px;
}

/* Individual Tab */
.tab {
  padding: 10px 20px;
  border-radius: 8px;
  background: #e9f0ff;
  text-decoration: none;
  font-weight: 600;
  color: #333;
  transition: 0.25s;
}

/* Hover Effect */
.tab:hover {
  background: #cfe1ff;
}

/* Active Tab */
.active {
  background: #0d6efd;
  color: white !important;
}

/* Content Section */
.content {
  padding: 20px;
  border-radius: 8px;
}
</style>
