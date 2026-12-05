import express from 'express'
import {getMovies} from '../controllers/movie-controller.js'

const routes = express.Router()

routes.get('/get-movies',getMovies);

export default routes