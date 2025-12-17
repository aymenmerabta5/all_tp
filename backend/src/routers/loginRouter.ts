import { Router, type Request, type Response } from 'express';
import bcrypt from 'bcryptjs';
import db from '../db/db';
import jwt from 'jsonwebtoken';

const router = Router();

interface User {
    id: number;
    email: string;
    password: string;
    created_at: string;
}

router.post('/', async (req: Request, res: Response) => {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    
    const user: User | undefined = db.query('SELECT * FROM users WHERE email = ?').get(email) as User | undefined;
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
    return res.status(200).json({ message: 'Login successful', token, id: user.id.toString(), email: user.email });
})

export default router;