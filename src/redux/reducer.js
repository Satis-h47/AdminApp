// loginReducer.js
const initialState = false;

const loginReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'Login':
      return !state;
    default:
      return state; // ← important!
  }
};

export default loginReducer;
