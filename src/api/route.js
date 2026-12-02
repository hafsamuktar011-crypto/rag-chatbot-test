import express from 'express'
import chromaDbRoutes from './chroma-db/routes/chroma-db.route.js'
import mysqlRoutes from './mysql/routes/mysql.route.js'

export const mainRouter=express.Router()

mainRouter.use('/mysql',mysqlRoutes)

mainRouter.use('/chroma-db',chromaDbRoutes)