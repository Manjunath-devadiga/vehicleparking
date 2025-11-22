<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="card shadow-sm">
          <div class="card-header text-center fw-bold">
            <h3>Login</h3>
          </div>

          <div class="card-body">
            <div v-if="error" class="alert alert-danger text-center">
              {{ error }}
            </div>

            <form @submit.prevent="login">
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

              <button class="btn btn-primary w-100" :disabled="loading">
                <span v-if="loading">
                  <span class="spinner-border spinner-border-sm"></span>
                  Logging in...
                </span>
                <span v-else>Submit</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { postData } from "../util/Httpservice.js";

export default {
  name: "LoginPage",

  data() {
    return {
      email: "",
      password: "",
      loading: false,
      error: "",
    };
  },

  methods: {
    async login() {
      this.error = "";
      this.loading = true;

      try {
        const res = await postData("/api/authServices/login", {
          email: this.email,
          password: this.password,
        });

        console.log("Login Response:-", res);

        if (res.data.token) {
          sessionStorage.setItem("jwtToken", res.data.token);
          sessionStorage.setItem("email", res.data.email);
          if (res.data.is_admin) {
            this.$router.push("/admin/home");
          } else {
            this.$router.push("/admin");
          }
        }

        // Redirect based on role
      } catch (err) {
        this.error =
          err.response?.data?.message || "Invalid email or password.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
