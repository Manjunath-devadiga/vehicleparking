<template>
  <div class="user-container card shadow-sm">
    <h2 class="title text-primary fw-bold">Registered Users</h2>

    <div v-if="loading" class="text-center py-3">
      <div class="spinner-border"></div>
      <p>Loading users...</p>
    </div>

    <div v-else class="table-wrapper">
      <table
        class="table table-bordered table-hover align-middle bg-white shadow-sm"
      >
        <thead class="table-primary">
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="u in users" :key="u.id" class="table-row">
            <td>{{ u.id }}</td>
            <td>{{ u.username }}</td>
            <td>{{ u.email }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { postData } from "../util/Httpservice.js";

export default {
  name: "UserList",

  data() {
    return {
      users: [],
      loading: true,
    };
  },

  mounted() {
    this.fetchUsers();
  },

  methods: {
    async fetchUsers() {
      try {
        const response = await postData("/api/adminServices/landing", {
          email: sessionStorage.getItem("email"),
        });

        this.users = response.data.data.users || [];
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.user-container {
  width: 90%;
  margin: 30px auto;
  background: #ffffff;
  padding: 25px;
  border-radius: 15px;
  font-family: "Segoe UI", sans-serif;
}

/* Title */
.title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 20px;
}

/* Table */
.table-wrapper {
  overflow-x: auto;
}

.table th {
  font-weight: 600;
}

.table-row {
  transition: 0.2s ease;
}

.table-row:hover {
  background: #eef6ff;
  transform: scale(1.01);
}
</style>
