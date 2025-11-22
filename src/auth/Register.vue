<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-header text-center fw-bold"><h3>Register</h3></div>

          <div class="card-body">
            <!-- Error Message -->
            <div v-if="error" class="alert alert-danger text-center">
              {{ error }}
            </div>

            <form @submit.prevent="register">
              <div class="mb-3">
                <label>Name</label>
                <input
                  v-model="name"
                  type="text"
                  class="form-control"
                  placeholder="Enter name"
                  required
                />
              </div>

              <div class="mb-3">
                <label>Email</label>
                <input
                  v-model="email"
                  type="email"
                  class="form-control"
                  placeholder="Enter email"
                  required
                />
              </div>

              <div class="mb-3">
                <label>Password</label>
                <input
                  v-model="password"
                  type="password"
                  class="form-control"
                  placeholder="Enter password"
                  required
                />
              </div>

              <button class="btn btn-warning w-100" :disabled="loading">
                <span v-if="loading">
                  <span class="spinner-border spinner-border-sm"></span>
                  Registering...
                </span>
                <span v-else>Register</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "RegisterPage",

  data() {
    return {
      name: "",
      email: "",
      password: "",
      loading: false,
      error: "",
    };
  },

  methods: {
    async register() {
      this.error = "";
      this.loading = true;

      try {
        const res = await axios.post(
          "http://localhost:5000/api/authServices/register",
          {
            username: this.name,
            email: this.email,
            password: this.password,
          }
        );

        localStorage.setItem("user", JSON.stringify(res.data.data));

        // Redirect
        this.$router.push("/");
      } catch (e) {
        this.error =
          e.response?.data?.message || "Registration failed. Try again.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
