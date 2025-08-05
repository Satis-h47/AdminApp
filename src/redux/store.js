// store.js
import { createStore } from 'redux';
import loginReducer from './reducer'; // adjust the path if needed

const store = createStore(loginReducer);

export default store;
