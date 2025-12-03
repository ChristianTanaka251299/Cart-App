import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
  type NavigationGuardNext,
  type RouteLocationNormalized,
} from "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    title?: string;
    requiresAuth?: boolean;
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "catalog",
    component: () => import("../views/Catalog.vue"),
    meta: {
      title: "Product Catalog",
    },
  },
  {
    path: "/add-product",
    name: "add-product",
    component: () => import("../views/AddProduct.vue"),
    meta: {
      title: "Add Product",
    },
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("../views/Cart.vue"),
    meta: {
      title: "Shopping Cart",
    },
  },
  // 404 Not Found
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    redirect: "/",
  },
];

// Create router instance
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Navigation guard with types
router.beforeEach(
  (
    to: RouteLocationNormalized,
    from: RouteLocationNormalized,
    next: NavigationGuardNext
  ) => {
    const title = to.meta.title || "Cart Project";
    document.title = title;

    next();
  }
);

export default router;
