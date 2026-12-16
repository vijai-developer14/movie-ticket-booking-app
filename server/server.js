import express from 'express'
import routes from './routes/movie-routes.js'
import locationRoutes from './routes/location-routes.js'
import cors from 'cors'

const app = express()
app.use(cors())

app.listen(3000, ()=>{
    console.log('app listening to port 3000')
});

app.use('/api/movies', routes)
app.use('/api/locations', locationRoutes)

