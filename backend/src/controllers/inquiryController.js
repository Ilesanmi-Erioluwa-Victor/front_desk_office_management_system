import { prisma } from '../utils/prisma.js';

export const getInquiries = async (req, res, next) => {
  try {
    const { search = '', status, page = '1', limit = '10' } = req.query;
    const take = Number(limit);
    const skip = (Number(page) - 1) * take;
    const where = {
      ...(status && { status }),
      ...(search && {
        OR: [
          { customerName: { contains: search, mode: 'insensitive' } },
          { customerPhone: { contains: search, mode: 'insensitive' } },
          { subject: { contains: search, mode: 'insensitive' } },
          { assignedTo: { contains: search, mode: 'insensitive' } }
        ]
      })
    };
    const [items, total] = await Promise.all([
      prisma.inquiry.findMany({ where, orderBy: { createdAt: 'desc' }, skip, take }),
      prisma.inquiry.count({ where })
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / take) });
  } catch (error) {
    next(error);
  }
};

export const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await prisma.inquiry.create({ data: req.body });
    res.status(201).json(inquiry);
  } catch (error) {
    next(error);
  }
};

export const updateInquiry = async (req, res, next) => {
  try {
    const inquiry = await prisma.inquiry.update({ where: { id: req.params.id }, data: req.body });
    res.json(inquiry);
  } catch (error) {
    next(error);
  }
};

export const resolveInquiry = async (req, res, next) => {
  try {
    const inquiry = await prisma.inquiry.update({
      where: { id: req.params.id },
      data: { status: 'RESOLVED', response: req.body.response, resolvedAt: new Date() }
    });
    res.json(inquiry);
  } catch (error) {
    next(error);
  }
};
