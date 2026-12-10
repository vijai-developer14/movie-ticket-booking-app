import pool from '../config/db.js'

export const getMovies = async (req, res)=>{
    try{
        const cursor = parseInt(req.params.cursor) || null
        const limit = parseInt(req.params.limit) || 2; 
        
        var query = 'SELECT * FROM movies'
        const params = [];

        if(cursor){
            query += ' WHERE movie_id < ?'
            params.push(cursor)
        }
        query += ' ORDER BY movie_id DESC LIMIT ?'
        params.push(limit)

        const [rows] = await pool.query(query, params)
        
        const nextCursor = rows.length > 0 ? rows[rows.length - 1].movie_id : null 
        console.log(rows)
        return res.status(200).json({
            data: rows ,
            pagination:{
                nextCursor:nextCursor,
                hasMore: rows.length === limit
            }

        })
    }
    catch (err){
        console.error(err)
        return res.status(400).json({message:err})
    
    }
}
