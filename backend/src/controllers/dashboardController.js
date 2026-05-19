import { prisma } from '../utils/prisma.js';
import { toCsv } from '../utils/csv.js';

export const summary = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalVisitorsToday,
      pendingAppointments,
      openInquiries,
      completedAppointments,
      recentVisitors,
      recentAppointments,
      recentInquiries,
      visitorTrend,
      appointmentStatus,
      inquiryStatus
    ] = await Promise.all([
      prisma.visitor.count({ where: { createdAt: { gte: today, lt: tomorrow }, status: { not: 'ARCHIVED' } } }),
      prisma.appointment.count({ where: { status: 'SCHEDULED' } }),
      prisma.inquiry.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
      prisma.appointment.count({ where: { status: 'COMPLETED' } }),
      prisma.visitor.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
      prisma.appointment.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
      prisma.inquiry.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
      prisma.visitor.groupBy({ by: ['status'], _count: true }),
      prisma.appointment.groupBy({ by: ['status'], _count: true }),
      prisma.inquiry.groupBy({ by: ['status'], _count: true })
    ]);

    res.json({
      cards: { totalVisitorsToday, pendingAppointments, openInquiries, completedAppointments },
      recentActivities: [
        ...recentVisitors.map((item) => ({ type: 'Visitor', title: item.fullName, status: item.status, date: item.createdAt })),
        ...recentAppointments.map((item) => ({ type: 'Appointment', title: item.visitorName, status: item.status, date: item.createdAt })),
        ...recentInquiries.map((item) => ({ type: 'Inquiry', title: item.subject, status: item.status, date: item.createdAt }))
      ]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 8),
      charts: {
        visitorTrend: visitorTrend.map((item) => ({ name: item.status.replaceAll('_', ' '), value: item._count })),
        appointmentStatus: appointmentStatus.map((item) => ({ name: item.status.replaceAll('_', ' '), value: item._count })),
        inquiryStatus: inquiryStatus.map((item) => ({ name: item.status.replaceAll('_', ' '), value: item._count }))
      }
    });
  } catch (error) {
    next(error);
  }
};

export const records = async (req, res, next) => {
  try {
    const { search = '' } = req.query;
    const [visitors, appointments, inquiries] = await Promise.all([
      prisma.visitor.findMany({
        where: { fullName: { contains: search, mode: 'insensitive' } },
        take: 25,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.appointment.findMany({
        where: { visitorName: { contains: search, mode: 'insensitive' } },
        take: 25,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.inquiry.findMany({
        where: { subject: { contains: search, mode: 'insensitive' } },
        take: 25,
        orderBy: { createdAt: 'desc' }
      })
    ]);
    res.json({ visitors, appointments, inquiries });
  } catch (error) {
    next(error);
  }
};

export const exportCsv = async (req, res, next) => {
  try {
    const visitors = await prisma.visitor.findMany({ orderBy: { createdAt: 'desc' }, take: 1000 });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="front-desk-visitors.csv"');
    res.send(toCsv(visitors));
  } catch (error) {
    next(error);
  }
};
