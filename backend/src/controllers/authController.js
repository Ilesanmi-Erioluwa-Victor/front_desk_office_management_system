import bcrypt from 'bcrypt';
import { prisma } from '../utils/prisma.js';
import { publicUser, signToken } from '../utils/auth.js';

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    return next(error);
  }
};

export const logout = (req, res) => {
  res.json({ message: 'Logout successful. Remove the token from client storage.' });
};

export const me = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return res.status(404).json({ message: 'User not found.' });
    return res.json(publicUser(user));
  } catch (error) {
    return next(error);
  }
};
