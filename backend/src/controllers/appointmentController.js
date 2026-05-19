import { prisma } from '../utils/prisma.js';

const ensureNoConflict = async ({ staffAssigned, date, time, id }) => {
  const conflict = await prisma.appointment.findFirst({
    where: {
      staffAssigned,
      date: new Date(date),
      time,
      status: { in: ['SCHEDULED'] },
      ...(id && { id: { not: id } })
    }
  });

  if (conflict) {
    const error = new Error('Appointment conflict detected for the selected staff, date, and time.');
    error.status = 409;
    throw error;
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    const { search = '', status, page = '1', limit = '10' } = req.query;
    const take = Number(limit);
    const skip = (Number(page) - 1) * take;
    const where = {
      ...(status && { status }),
      ...(search && {
        OR: [
          { visitorName: { contains: search, mode: 'insensitive' } },
          { visitorPhone: { contains: search, mode: 'insensitive' } },
          { staffAssigned: { contains: search, mode: 'insensitive' } }
        ]
      })
    };
    const [items, total] = await Promise.all([
      prisma.appointment.findMany({ where, orderBy: [{ date: 'asc' }, { time: 'asc' }], skip, take }),
      prisma.appointment.count({ where })
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / take) });
  } catch (error) {
    next(error);
  }
};

export const createAppointment = async (req, res, next) => {
  try {
    await ensureNoConflict(req.body);
    const appointment = await prisma.appointment.create({
      data: { ...req.body, date: new Date(req.body.date) }
    });
    res.status(201).json(appointment);
  } catch (error) {
    next(error);
  }
};

export const updateAppointment = async (req, res, next) => {
  try {
    if (req.body.staffAssigned && req.body.date && req.body.time) {
      await ensureNoConflict({ ...req.body, id: req.params.id });
    }
    const appointment = await prisma.appointment.update({
      where: { id: req.params.id },
      data: { ...req.body, ...(req.body.date && { date: new Date(req.body.date) }) }
    });
    res.json(appointment);
  } catch (error) {
    next(error);
  }
};

export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const appointment = await prisma.appointment.update({
      where: { id: req.params.id },
      data: { status: req.body.status }
    });
    res.json(appointment);
  } catch (error) {
    next(error);
  }
};
