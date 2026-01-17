import { createStore } from "vuex";

export default createStore({
  state: {
    user: null,
  },
  getters: {
    username: (state) => state.user?.username || "",
    userRoles: (state) => state.user?.roles || [],
    isAdmin: (state) => state.user?.roles?.includes("Admin") || false,
    isEditor: (state) => state.user?.roles?.includes("Editor") || false,
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
    },
    clearUser(state) {
      state.user = null;
    },
  },
  actions: {},
  modules: {},
});
