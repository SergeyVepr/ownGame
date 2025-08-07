export interface iState {
    user: {
        login: string,
        password: string,
    },
    scores: {
        score: number,
    }
}

export interface iAction {
    type: string,
    payload: string | number
}