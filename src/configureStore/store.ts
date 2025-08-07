import {legacy_createStore as createStore} from "redux";
import {ownGameReducer} from "../reducers/ownGameReducer.ts";
import type {iState} from "../utils/types.ts";

export const initialState:iState = {
    user:{
        login: "",
        password: "",
    },
    scores: {
        score: 0,
    }
}


export const store :iState = createStore(ownGameReducer, initialState);