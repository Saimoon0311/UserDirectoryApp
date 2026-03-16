const initialState = {
  users: [],
  favorites: [], // [{id, note}]
  loading: false,
  error: null,
};

const usersReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'FETCH_USERS_START':
      return { ...state, loading: true };
    case 'FETCH_USERS_SUCCESS':
      return { ...state, users: action.payload, loading: false };
    case 'FETCH_USERS_FAIL':
      return { ...state, error: action.payload, loading: false };
    case 'TOGGLE_FAVORITE':
      const existing = state.favorites.find(f => f.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          favorites: state.favorites.filter(f => f.id !== action.payload.id),
        };
      }
      return {
        ...state,
        favorites: [...state.favorites, { id: action.payload.id, note: '' }],
      };
    case 'UPDATE_NOTE':
      return {
        ...state,
        favorites: state.favorites.map(f =>
          f.id === action.payload.id ? { ...f, note: action.payload.note } : f,
        ),
      };
    default:
      return state;
  }
};

// Action creators (this fixes the import error)
export const toggleFavorite = user => ({
  type: 'TOGGLE_FAVORITE',
  payload: user,
});
export const updateNote = payload => ({ type: 'UPDATE_NOTE', payload });

export default usersReducer;
