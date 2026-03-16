const initialState = {
  isAuthenticated: false,
  userEmail: null,
  token: null,
  lastLogin: null,
  rememberedEmail: null,
  rememberedPassword: null, // ← NEW
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        userEmail: action.payload.email,
        token: action.payload.token,
        lastLogin: new Date().toISOString(),
        rememberedEmail: action.payload.remember ? action.payload.email : null,
        rememberedPassword: action.payload.remember
          ? action.payload.password
          : null,
      };
    case 'LOGOUT':
      return { ...initialState };
    default:
      return state;
  }
};

export const loginSuccess = payload => ({ type: 'LOGIN_SUCCESS', payload });
export const logoutAction = () => ({ type: 'LOGOUT' });

export default authReducer;
