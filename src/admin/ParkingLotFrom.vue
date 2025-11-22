<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <div class="container my-5 d-flex justify-content-center">
      <div class="card shadow-lg p-4" style="max-width: 650px; width: 100%">
        <h3 class="text-center mb-4 text-primary fw-bold">
          {{ isEdit ? "Edit Parking Lot" : "Add Parking Lot" }}
        </h3>

        <form @submit.prevent="submitForm">
          <div class="mb-3">
            <label class="form-label fw-semibold">Prime Location Name</label>
            <input
              v-model="locationName"
              type="text"
              class="form-control"
              placeholder="Enter Location Name"
              required
            />
          </div>

          <!-- Address -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Address</label>
            <input
              v-model="address"
              type="text"
              class="form-control"
              placeholder="Enter Address"
              required
            />
          </div>

          <!-- Pincode -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Pincode</label>
            <input
              v-model="pincode"
              type="text"
              class="form-control"
              required
            />
          </div>

          <!-- Price + Spots -->
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Price Per Unit</label>
              <input
                v-model.number="price"
                type="number"
                class="form-control"
                required
              />
            </div>

            <div class="col-md-6 mb-3">
              <label class="form-label fw-semibold">Number of Spots</label>
              <input
                v-model.number="maxSpots"
                type="number"
                class="form-control"
                required
              />
            </div>
          </div>

          <!-- Buttons -->
          <div class="d-flex justify-content-center gap-3 mt-4">
            <button class="btn btn-primary px-4">
              {{ isEdit ? "Update Lot" : "Add Lot" }}
            </button>

            <router-link to="/admin/home">
              <button type="button" class="btn btn-secondary px-4">
                Cancel
              </button>
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { postData } from "../util/Httpservice.js";

export default {
  name: "ParkingLotForm",

  data() {
    return {
      isEdit: false,
      id: null,

      locationName: "",
      address: "",
      pincode: "",
      price: "",
      maxSpots: "",
    };
  },

  mounted() {
    if (this.$route.params.id) {
      this.isEdit = true;
      this.id = this.$route.params.id;
      this.loadLot();
    }
  },

  methods: {
    // ▶ Load lot details in edit mode
    async loadLot() {
      try {
        const { data } = await postData("/api/parkingServices/getParkingLot", {
          lotId: this.id,
        });

        const lot = data.data;

        this.locationName = lot.locationName;
        this.address = lot.address;
        this.pincode = lot.pincode;
        this.price = lot.price;
        this.maxSpots = lot.maxSpots;
      } catch (error) {
        console.error("Error loading lot:", error);
      }
    },

    async submitForm() {
      try {
        const payload = {
          lotId: this.id,
          locationName: this.locationName,
          address: this.address,
          pincode: this.pincode,
          price: this.price,
          maxSpots: this.maxSpots,
        };

        const api = this.isEdit
          ? "/api/parkingServices/updateParkingLot"
          : "/api/parkingServices/addParkingLot";

        await postData(api, payload);

        alert(this.isEdit ? "Parking Lot Updated!" : "Parking Lot Added!");

        this.$router.push("/admin/home");
      } catch (error) {
        console.error("Error submitting lot:", error);
      }
    },
  },
};
</script>

<style scoped>
body {
  font-family: "Segoe UI", sans-serif;
}
</style>
