const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/IndexPage.vue") }],
  },
  {
    path: "/login",
    component: () => import("src/pages/Me/Login/LoginView.vue"),
  },
  {
    path: "/register",
    component: () => import("src/pages/Me/Register/RegisterView.vue"),
  },
  {
    path: "/service-list",
    component: () => import("src/pages/Services/ServicesList.vue"),
  },
  {
    path: "/service-form",
    component: () => import("src/pages/Services/ServiceForm.vue"),
  },
  {
    path: "/service-start",
    component: () => import("src/pages/Services/ServiceStart.vue"),
  },
  {
    path: "/accept-form",
    component: () => import("src/pages/Accept/AcceptForm.vue"),
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
