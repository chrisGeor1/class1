// import express package
import express from "express";

// import functions from the controller
import {addDrink, getDrinks} from "../controllers/drinks.controller.js";

// create an instance of express router
const drinksRoute = express.Router();

// post request to add drink
drinksRoute.post("/" , addDrink);
// get request to get drinks
drinksRoute.get("/" , getDrinks);

// export the drinks route
export default drinksRoute;
