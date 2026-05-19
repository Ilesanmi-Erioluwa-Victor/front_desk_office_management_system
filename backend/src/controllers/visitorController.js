import { prisma } from '../utils/prisma.js';
import { generateBadgeNumber } from '../utils/badge.js';

export const getVisitors = async (req, res, next) => {
  try {
    const { search = '', status, page = '1', limit = '10' } = req.query;
    const take = Number(limit);
    const skip = (Number(page) - 1) * take;
    const where = {
      ...(status && { status }),
      ...(search && {
        OR: [
          { fullName: { contains: search, mode: 'insensitive' } },
          { phone: { contains: search, mode: 'insensitive' } },
          { hostName: { contains: search, mode: 'insensitive' } },
          { badgeNumber: { contains: search, mode: 'insensitive' } }
        ]
      })
    };

    const [items, total] = await Promise.all([
      prisma.visitor.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take }),
      prisma.visitor.count({ where })
    ]);

    res.json({ items, total, page: Number(page), pages: Math.ceil(total / take) });
  } catch (error) {
    next(error);
  }
};

export const createVisitor = async (req, res, next) => {
  try {
    const visitor = await prisma.visitor.create({
      data: {
        ...req.body,
        badgeNumber: generateBadgeNumber(),
        status: req.body.status || 'CHECKED_IN',
        checkIn: new Date()
      }
    });
    res.status(201).json(visitor);
  } catch (error) {
    next(error);
  }
};

export const getVisitor = async (req, res, next) => {
  try {
    const visitor = await prisma.visitor.findUnique({ where: { id: req.params.id } });
    if (!visitor) return res.status(404).json({ message: 'Visitor not found.' });
    return res.json(visitor);
  } catch (error) {
    return next(error);
  }
};

export const updateVisitor = async (req, res, next) => {
  try {
    const visitor = await prisma.visitor.update({ where: { id: req.params.id }, data: req.body });
    res.json(visitor);
  } catch (error) {
    next(error);
  }
};

export const deleteVisitor = async (req, res, next) => {
  try {
    const visitor = await prisma.visitor.update({
      where: { id: req.params.id },
      data: { status: 'ARCHIVED' }
    });
    res.json(visitor);
  } catch (error) {
    next(error);
  }
};

export const checkoutVisitor = async (req, res, next) => {
  try {
    const visitor = await prisma.visitor.update({
      where: { id: req.params.id },
      data: { status: 'CHECKED_OUT', checkOut: new Date() }
    });
    res.json(visitor);
  } catch (error) {
    next(error);
  }
};
