import {CHANGE_LOGIN} from "../actions/userAction.ts";
import type {iAction, iState} from "../utils/types.ts";
import {initialState} from "../configureStore/store.ts";


export const ownGameReducer = (state: iState = initialState, action: iAction) => {
    switch (action.type) {
        case CHANGE_LOGIN:
            return {...state, user: {...state.user ,login: action.payload}};
        default:
            return state;
    }
}