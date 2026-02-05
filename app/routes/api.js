import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import CityController from '../controllers/cityController.js';
import AttractionController from '../controllers/attractionController.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)
router.delete('/users/:id', [verifyToken], UserController.destroy)

router.get('/cities', CityController.index);
router.get('/cities/:id', CityController.show);
router.post('/cities', CityController.store);
router.put('/cities/:id', CityController.update);
router.delete('/cities/:id', CityController.destroy);

router.get('/attractions', AttractionController.index);
router.get('/attractions/:id', AttractionController.show);
router.post('/attractions', AttractionController.store);
router.put('/attractions/:id', AttractionController.update);
router.delete('/attractions/:id', AttractionController.destroy);

export default router
