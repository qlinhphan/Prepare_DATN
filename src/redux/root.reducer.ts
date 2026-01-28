import { combineReducers } from 'redux'
import userReducer from './user.reducer'

const rootReducer = combineReducers({
    // Define a top-level state field named `todos`, handled by `todosReducer`
    patientSearchByImg: userReducer
})

export default rootReducer