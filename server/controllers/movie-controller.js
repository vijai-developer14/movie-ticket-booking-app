import pool from '../config/db.js'

export const getMovies = async (req, res)=>{
    try{
        const query = await pool.query('SELECT * FROM movies')
        return res.status(200).json(query[0])
    }
    catch (err){
        console.error(err)
        return res.status(400).json({message:err})
    
    }
}
