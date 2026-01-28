import { Outlet } from "react-router"
import Header from "./header"
import Sidebar from "./sidebar"
import { useEffect, useState } from "react"

const Admin = () => {

    return (
        <div>
            <div>
                <Header></Header>
            </div>
            <div style={{ display: 'flex' }}>
                <div>
                    <Sidebar></Sidebar>
                </div>
                <div style={{ width: '100%' }}>
                    <Outlet></Outlet>
                </div>
            </div>
        </div>
    )
}

export default Admin