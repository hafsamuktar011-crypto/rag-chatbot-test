import express from 'express';
import { queryAssistantValidation } from '../../shared/validation/rag.validation.js';
// import {
// getMysqlController,
// postMysqlController,
// } from '../controller/mysql.controller.js';
export const router = express.Router();
/**
@route POST /api/mysql
@desc Upload a .txt file, chunk, embed, and store in MySQL
*/

router.post('/', postMysqlController,postMysqlController);

/**
@route GET /api/mysql
@desc Query the MySQL RAG assistant
*/
router.get('/', queryAssistantValidation, getMysqlController);
export default router;