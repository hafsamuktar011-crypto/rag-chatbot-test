// import { executeQuery } from '../../../db/db.config.js';
import { executeQuery } from '../../../../db/db.config.js';
import { chunkText } from '../../../utils/chunk.js';
// import { cosineSimilarity } from '../../../utils/cosine.js';
import {
generateAnswer,
getDocumentEmbedding,
getQueryEmbedding,
} from '../../../utils/gemini.js';
// How many top matching chunks to feed to the model as context
const TOP_K = 3;
 

// // demo behavoir:wipe previous date so each upload starts clean
// await executeQuery('TRUNCATE TABLE handbook_page');


/**
Ingest: split text into chunks, embed each one, and store it in MySQL.
@param {string} text
@returns {Promise<{chunkCount: number, store: string}>}
*/
export const ingestMysqlService = async text => {
const chunks = chunkText(text);
if (chunks.length === 0) {
const error = new Error('No text chunks found in the uploaded file.');
error.statusCode = 400;
throw error;
}


// embed and inser one chunk at a time

for(const chunk of chunks){
    const embedding=await getDocumentEmbedding(chunk)
    await executeQuery(
        'INSERT INTO handbook_pages(content ,embedding)VALUES (?,?)',
        [chunk,JSON.stringify(embedding)]

    )
}
return {chunkCount:chunks.length,store:'mysql'};
}