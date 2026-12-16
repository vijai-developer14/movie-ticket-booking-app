import express from 'express'
import {getLocations} from '../controllers/location-controller.js'
const locationRoutes = express.Router()

locationRoutes.get('/get-locations', getLocations)

export default locationRoutes