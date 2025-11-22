<template>
  <div class="dashboard-wrapper d-flex flex-column min-vh-100">

    <div class="content container my-4 flex-grow-1">

      <!-- Recent Parking History -->
      <div class="card shadow-sm mb-4">
        <div class="card-header bg-primary text-white fw-semibold">
          Recent Parking History
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead class="table-primary">
              <tr>
                <th>Lot</th>
                <th>Spot No</th>
                <th>Vehicle</th>
                <th>Parked From</th>
                <th>Parked To</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colspan="6" class="text-center text-muted py-4 fw-semibold">
                  No parking history found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Parking Lot Availability -->
      <div class="card shadow-sm mb-4">
        <div class="card-header bg-primary text-white fw-semibold">
          Parking Lot Availability
        </div>

        <div class="table-responsive">
          <table class="table table-bordered table-hover align-middle">
            <thead class="table-primary">
              <tr>
                <th>Lot Name</th>
                <th>Total Spots</th>
                <th>Occupied</th>
                <th>Available</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Dmart</td>
                <td>2</td>
                <td>1</td>
                <td>4</td>
                <td>
                  <span class="badge bg-success px-3 py-2">Available</span>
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
};
</script>

<style scoped>
.dashboard-wrapper {
  background: #f5f7fb;
  font-family: "Segoe UI", sans-serif;
}

/* Card Header */
.card-header {
  font-size: 16px;
}

/* Table Styling */
.table th {
  font-weight: 600;
  color: #333;
}

/* Status Badge */
.badge {
  font-size: 13px;
}
</style>
