<template>
  <div class="user-dashboard">
    <!-- Main Content -->
    <div class="container mt-4">
      <div class="card main-card shadow-sm border-0">
        <div
          class="card-header d-flex justify-content-between align-items-center bg-primary text-white"
        >
          <h5 class="mb-0 fw-bold">Recent Parking History</h5>

          <router-link to="/user/bookspot" class="btn btn-success">
            Book Spot
          </router-link>
        </div>

        <!-- Table Section -->
        <div class="table-responsive">
          <table class="table table-bordered table-hover mb-0 align-middle">
            <thead class="table-primary">
              <tr>
                <th>Lot</th>
                <th>Spot No</th>
                <th>Parking Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <!-- Empty State -->
              <tr v-if="history.length === 0">
                <td colspan="5" class="text-center py-4 text-muted fw-semibold">
                  No parking history found.
                </td>
              </tr>

              <!-- Dynamic Items -->
              <tr v-for="item in history" :key="item.id">
                <td>{{ item.lot }}</td>
                <td>{{ item.spot }}</td>
                <td>{{ item.time }}</td>

                <td>
                  <span
                    v-if="item.status === 'Completed'"
                    class="badge bg-success px-2 py-2"
                    >Completed</span
                  >
                  <span v-else class="badge bg-warning text-dark px-2 py-2"
                    >Active</span
                  >
                </td>

                <td>
                  <button class="btn btn-outline-primary btn-sm px-3">
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "UserDashboard",

  data() {
    return {
      userEmail: "Manjunath@gmail.com",
      history: [],
    };
  },
};
</script>

<style scoped>
.user-dashboard {
  background-color: #f5f7fb;
  min-height: 100vh;
  font-family: "Segoe UI", sans-serif;
}

.main-card {
  border-radius: 12px;
  overflow: hidden;
}

.card-header {
  padding: 15px 20px;
  font-size: 16px;
}

.table th {
  font-weight: 600;
  color: #333;
}

.badge {
  font-size: 13px;
}
</style>
