export const CHANGE_LOGIN = "CHANGE_LOGIN";
export const CHANGE_SCORE = "CHANGE_SCORE";


export const changeLogin = (login: string) => {
    return {
        type: CHANGE_LOGIN,
        payload: login
    };
}

export const changeScore = (score: number) => {
    return {
        type: CHANGE_SCORE,
        payload: score
    }
}