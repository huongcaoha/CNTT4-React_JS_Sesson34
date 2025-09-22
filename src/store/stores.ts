import { combineReducers, createStore } from 'redux';
import { studentReducer } from './studentReducer';

const rootReducer = combineReducers({
    students : studentReducer
})

export const stores = createStore(rootReducer);

export type rootState = ReturnType<typeof rootReducer>