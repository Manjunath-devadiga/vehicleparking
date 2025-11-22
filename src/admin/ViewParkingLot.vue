<template>
  <div class="container mt-4">
    <h3 class="mb-4">Parking Spot in {{ lotName }}</h3>

    <div class="card shadow-sm">
      <div class="card-body p-0">
        <table class="table mb-0">
          <thead class="table-light">
            <tr>
              <th>Spot ID</th>
              <th>Status</th>
              <th>User Details</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="spot in spots" :key="spot.spot_id">
              <td>{{ spot.spot_id }}</td>

              <td>
                <span
                  class="badge"
                  :class="spot.is_occupied ? 'bg-danger' : 'bg-success'"
                >
                  {{ spot.is_occupied ? "Occupied" : "Unoccupied" }}
                </span>
              </td>

              <td>
                <div v-if="spot.is_occupied">
                  <strong>User:</strong> {{ spot.user.username }} <br />
                  <strong>Email:</strong> {{ spot.user.email }} <br />
                  <strong>Address:</strong> {{ spot.address }} <br />
                  <strong>Vehicle No:</strong> {{ spot.vehicle_no }} <br />
                  <strong>Since:</strong> {{ spot.entry_time }}
                </div>

                <div v-else>N/A</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <button class="btn btn-primary mt-3" @click="$router.go(-1)">Back</button>
  </div>
</template>

<script>
import { postData } from "../util/Httpservice.js";

export default {
  name: "ViewParkingLot",

  data() {
    return {
      lotName: "",
      spots: [],
    };
  },

  mounted() {
    this.loadSpots();
  },

  methods: {
    async loadSpots() {
      const lotId = this.$route.params.lotId;

      try {
        const response = await postData("/api/adminServices/landing", {
          lotId: lotId,
        });

        console.log("API RESPONSE:", response.data);

        this.lotName = response.data.lotName;
        this.spots = response.data.spots;
      } catch (err) {
        console.error("Error loading spots:", err);
      }
    },
  },
};
</script>

<style>
.badge {
  font-size: 0.8rem;
  padding: 6px 12px;
}
</style>
