import express from 'express'
import mysqlRoutes from './mysql/routes/mysql.route.js'

export const mainRouter=express.Router()

mainRouter.use('/mysql',mysqlRoutes)