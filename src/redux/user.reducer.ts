const initialState = {
    dataPatientViaImg: {
        user: {},
        diabetes: []
    }
}

// Use the initialState as a default value
export default function userReducer(state = initialState, action: any) {
    // The reducer normally looks at the action type field to decide what happens
    switch (action.type) {
        case 'search-patient-by-img': {
            console.log("check redux: ", action.payload)
            return {
                ...state,
                dataPatientViaImg: {
                    ...state.dataPatientViaImg,
                    user: action.payload.user_found,
                    diabetes: action.payload.diabetes
                }

            }
        }

        default:
            // If this reducer doesn't recognize the action type, or doesn't
            // care about this specific action, return the existing state unchanged
            return state
    }
}