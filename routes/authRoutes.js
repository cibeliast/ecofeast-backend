import express from 'express';
import { verifyToken } from '../middlewares/authMiddleware.js'; 
import { registerUser, loginUser, updateProfile } from '../controllers/authController.js'; 

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.put('/profile/:id', verifyToken, updateProfile);

export default router;