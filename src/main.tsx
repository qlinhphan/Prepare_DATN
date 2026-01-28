import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import User from './components/admin/user/user.tsx';
import Role from './components/admin/role/role.tsx';
import Admin from './components/admin/admin.tsx';
import App from './App.tsx';
import IntroAppInAdmin from './components/admin/intro.app.tsx';
import HeaderDoctor from './components/doctor/header.tsx';
import Doctor from './components/doctor/doctor.tsx';
import TablePatient from './components/doctor/patient/table.patient.tsx';
import Patient from './components/doctor/patient/Patient.tsx';
import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux'
import { store, persistor } from './redux/store.ts';
import Login from './components/auth/login.tsx';
import HeaderUpdateInfor from './components/doctor/update-infor/header.update.infor.tsx';


ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(

  <Provider store={store}>
    <PersistGate persistor={persistor}>

      {/* <React.StrictMode> */}
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<App />} >
            <Route index element={<User />} />
            <Route path='role' element={<Role />} />
            <Route path='intro-app' element={<IntroAppInAdmin />} />
          </Route>

          <Route path='/doctor' element={<Doctor></Doctor>}>
            <Route index element={<Patient></Patient>} />
          </Route>

          <Route path='/login' element={<Login></Login>}></Route>

          <Route path='/doctor/update' element={<HeaderUpdateInfor></HeaderUpdateInfor>}></Route>

        </Routes>
      </BrowserRouter>
      {/* </React.StrictMode> */}
    </PersistGate>
  </Provider>


);
