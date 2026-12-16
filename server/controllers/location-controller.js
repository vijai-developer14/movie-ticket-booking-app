import pool from '../config/db.js';

export const getLocations = async (req, res)=>{
    const [row] = await pool.query('SELECT * FROM cities')

    return res.status(200).json({data: row})
}