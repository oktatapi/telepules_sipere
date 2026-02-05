import User from './user.js';
import sequelize from '../database/database.js'
import City from './city.js';
import Attraction from './attraction.js';

const db = {};

/* Import your models and write here. 
For example User: */
db.User = User;
db.City = City;
db.Attraction = Attraction;

// await sequelize.sync({ alter: true })

/*
Write the relationships between the models here.
*/

export default db;
