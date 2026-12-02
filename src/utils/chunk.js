/**
 * split plain text into chunks(one non-empty line=onechunk).
 * @param{string} text
 * @returns {string[]}
 */

export const chunkText=text =>{
    const lines =text.split('\n');
    const chunks=[]

    for (const line of lines){
        const trimedline=line.trim()

        if(trimedline.length>0){
            chunks.push(trimedline)
        }
    }
    return chunks
}