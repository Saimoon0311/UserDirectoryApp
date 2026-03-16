const initialState = { darkMode: false };

const settingsReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'TOGGLE_DARK_MODE':
      return { darkMode: !state.darkMode };
    default:
      return state;
  }
};

export const toggleDarkMode = () => ({ type: 'TOGGLE_DARK_MODE' });
export default settingsReducer;
