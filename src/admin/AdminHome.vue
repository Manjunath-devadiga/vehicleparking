<template>
  <div class="d-flex flex-column min-vh-100 bg-light main-font">
    <div class="container my-4">
      <div class="card shadow-sm">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h4 class="fw-semibold mb-0">Parking Lots</h4>
            <router-link to="/admin/add-lot" class="btn btn-primary">
              + Add Parking Lot
            </router-link>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="text-center py-4">
            <div class="spinner-border"></div>
            <p>Loading parking lots...</p>
          </div>

          <!-- No Data -->
          <div
            v-else-if="parkingLots.length === 0"
            class="text-center py-3 text-muted"
          >
            No parking lots found.
          </div>

          <!-- Table -->
          <div v-else class="table-responsive">
            <table
              class="table table-bordered table-hover align-middle shadow-sm bg-white"
            >
              <thead class="table-primary">
                <tr>
                  <th>Lot Name</th>
                  <th>Address</th>
                  <th>Pin</th>
                  <th>Price</th>
                  <th>Total Spots</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="lot in parkingLots" :key="lot.id">
                  <td>{{ lot.locationName }}</td>
                  <td>{{ lot.address }}</td>
                  <td>{{ lot.pincode }}</td>
                  <td>{{ lot.price }}</td>
                  <td>{{ lot.maxSpots }}</td>

                  <td>
                    <div class="d-flex gap-2">
                      <button
                        class="btn btn-primary btn-sm text-white"
                        @click="$router.push('/admin/view-lot/' + lot.id)"
                      >
                        👁️
                      </button>

                      <button
                        class="btn btn-warning btn-sm text-white"
                        @click="$router.push(`/admin/edit-lot/${lot.id}`)"
                      >
                        ✏️
                      </button>

                      <!-- WORKING DELETE BUTTON -->
                      <button
                        class="btn btn-sm btn-danger"
                        @click="deleteLot(lot.id)"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { postData } from "../util/Httpservice.js";

export default {
  name: "AdminDashboard",

  data() {
    return {
      parkingLots: [],
      loading: true,
    };
  },

  mounted() {
    this.loadLots();
  },

  methods: {
    // Load parking lots
    loadLots() {
      postData("/api/adminServices/landing", {
        email: sessionStorage.getItem("email"),
      })
        .then(({ data }) => {
          console.log("Fetched Lots:", data);
          this.parkingLots = data?.data?.lots || [];
        })
        .catch((error) => {
          console.error("Error loading parking lots:", error);
        })
        .finally(() => {
          this.loading = false;
        });
    },

    // Delete Lot
    deleteLot(lotId) {
      if (!confirm("Are you sure you want to delete this parking lot?")) return;

      postData("/api/parkingServices/deleteParkingLot", { lotId: lotId })
        .then(({ data }) => {
          if (data.status === "success") {
            this.parkingLots = this.parkingLots.filter(
              (lot) => lot.id !== lotId
            );
            alert("Parking lot deleted successfully!");
          } else {
            alert(data.message || "Cannot delete parking lot!");
          }
        })
        .catch((error) => {
          console.error("Delete error:", error);
          alert("Failed to delete parking lot!");
        });
    },
  },
};
</script>

<style>
.main-font {
  font-family: "Segoe UI", sans-serif;
}
</style>
