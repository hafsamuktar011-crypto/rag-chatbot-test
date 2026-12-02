import express from 'express'
import mysqlRoutes from './mysql/routes/mysql.route.js'
import mysqlRoutes from './mysql/routes/mysql.route.js'

export const mainRouter=express.Router()

mainRouter.use('/mysql',mysqlRoutes)

mainRouter.use('/chroma-db',chromaDbRoutes)