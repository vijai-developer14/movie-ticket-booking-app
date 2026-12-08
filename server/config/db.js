import {createConnection, createPool} from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()

console.log({
    host:process.env.HOST,
    user:process.env.DB_USER,
    password:process.env.PASS,
    database:process.env.DB_NAME,
    port:process.env.PORT})

const pool = createPool({
    host:process.env.HOST,
    user:process.env.DB_USER,
    password:process.env.PASS,
    database:process.env.DB_NAME,
    port:process.env.PORT,
    allowPublicKeyRetrieval: true
})

export default pool