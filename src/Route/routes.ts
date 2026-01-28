import express from 'express'
import { addOneUser, deleteUser, findById, getAllUsers, helloUser, updateUser } from '../Controller/user.controller'
import upload from '../middle/upload.file'
import apiPython from '../Controller/test.api.python'
import { loginAgainController, loginController, logoutController } from '../Controller/auth.controller'
import { queryDetailPatientController, queryListPatientsController } from '../Controller/query.patient.controller'
import { addDiabetesController } from '../Controller/diabetes.controller'
import { findPatientViaFaceController } from '../Controller/find.patient.via.face.controller'
import checkAccessToken from '../middle/check.accessToken'
const route = express.Router()

route.get('/hello', helloUser)


route.post('/users', upload.single('file'), addOneUser)
route.put('/users/:id', upload.single('file'), updateUser)
route.delete('/users/:id', deleteUser)
route.get('/users/:id', findById)
route.get('/users', getAllUsers)

route.post('/ts', upload.single('file'), apiPython)

route.post('/login-app', loginController)
route.post('/login-again', loginAgainController)
route.post('/logout-app', checkAccessToken, logoutController)

route.get('/query-all-patients', queryListPatientsController)

route.post('/diabetes', addDiabetesController)

route.get('/detail-patient/:id', queryDetailPatientController)

route.post('/find-patient-via-face', upload.single('file'), findPatientViaFaceController)


const routes = (app: any) => {
    app.use('', route)
}

export default routes