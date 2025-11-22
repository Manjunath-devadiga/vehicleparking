<template>
  <div class="card p-4 shadow-sm" style="max-width: 400px; margin: auto">
    <h4 class="text-center mb-4">Book a Parking Spot</h4>

    <!-- Available Location -->
    <div class="mb-3">
      <label class="form-label fw-semibold">Available Location</label>

      <select v-model="form.lotId" class="form-select">
        <option value="">Select Location</option>

        <!-- Show locationName + address -->
        <option v-for="lot in availableLots" :key="lot.id" :value="lot.id">
          {{ lot.locationName }} - ({{ lot.address }})
        </option>
      </select>
    </div>

    <!-- Vehicle Number -->
    <div class="mb-3">
      <label class="form-label fw-semibold">Vehicle Number</label>
      <input
        type="text"
        v-model="form.vehicleNo"
        class="form-control"
        placeholder="Enter vehicle number"
      />
    </div>

    <button class="btn btn-primary w-100" @click="bookSpot">Book Now</button>
  </div>
</template>

<script>
import { getData } from "../util/Httpservice.js";

export default {
  name: "BookSpot",

  data() {
    return {
      availableLots: [],
      form: {
        lotId: "",
        vehicleNo: "",
      },
    };
  },

  mounted() {
    this.loadLocations();
  },

  methods: {
    async loadLocations() {
      try {
        const res = await getData("/api/getAvailableLots");

        console.log("API DATA:", res.data);
        this.availableLots = res.data.lots || [];
      } catch (err) {
        console.error("Error fetching lots:", err);
        alert("Failed to load locations");
      }
    },
  },
};
</script>
