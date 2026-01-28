const express = require('express')
const app = express()
import 'dotenv/config'
import { Request, Response } from "express"
import routes from './Route/routes'
import path from 'path'
import axios from "axios";
import CreateUserRoleSeed from './Seed/create.user.role'
const cors = require('cors')

app.use(cors())

const port = process.env.PORT

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

routes(app)

app.use(express.static(path.join(__dirname, 'public')));



app.listen(port, () => {
    console.log(path.join(__dirname, '../public'))
    console.log(`Example app listening on port ${port}`)
    CreateUserRoleSeed()
})