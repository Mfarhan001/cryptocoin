export const ThemeReducer = (state, action) => {
  switch (action.type) {
    case "SWITCH-THEME": {
      const newTheme =
        state.theme >= state.themes.length - 1 ? 0 : state.theme + 1;

      // Store current theme in localStorage
      localStorage.setItem("theme_value", newTheme);

      return {
        ...state,
        theme: newTheme,
      };
    }

    default:
      return state;
  }
};
