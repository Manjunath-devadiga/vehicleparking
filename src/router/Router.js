import { createRouter, createWebHistory } from "vue-router";

// Auth Pages
import Login from "../auth/Login.vue";
import Register from "../auth/Register.vue";

// Admin Pages
import AdminLayout from "../admin/AdminLayout.vue";
import AdminHome from "../admin/AdminHome.vue";
import ParkingLotFrom from "../admin/ParkingLotFrom.vue";
import UserList from "../admin/UserList.vue";
import ViewParkingLot from "../admin/ViewParkingLot.vue";

//User page
import UserHome from "../user/UserHome.vue";
import HomeLayout from "../user/HomeLayout.vue";
import SummaryDashboard from "../user/SummaryDashboard.vue";
import BookSpot from "../user/BookSpot.vue";

const routes = [
  { path: "/", name: "Login", component: Login },
  { path: "/register", name: "Register", component: Register },

  {
    path: "/admin",
    component: AdminLayout,
    children: [
      { path: "home", name: "AdminHome", component: AdminHome },
      { path: "add-lot", name: "AddLot", component: ParkingLotFrom },
      {
        path: "edit-lot/:id",
        name: "EditLot",
        component: ParkingLotFrom,
        props: true,
      },
      {
        path: "view-lot/:lotId",
        name: "ViewLot",
        component: ViewParkingLot,
        props: true,
      },
      { path: "user-list", component: UserList },
      { path: "", redirect: "/admin/home" },
    ],
  },

  //user Module
  {
    path: "/user",
    component: HomeLayout,
    children: [
      { path: "userhome", component: UserHome },
      { path: "summarydashboard", component: SummaryDashboard },
      { path: "bookspot", component: BookSpot },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
