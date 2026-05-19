import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  await prisma.user.upsert({
    where: { email: 'admin@frontdesk.local' },
    update: {},
    create: { name: 'System Administrator', email: 'admin@frontdesk.local', password, role: 'ADMIN' }
  });

  await prisma.user.upsert({
    where: { email: 'officer@frontdesk.local' },
    update: {},
    create: { name: 'Front Desk Officer', email: 'officer@frontdesk.local', password, role: 'FRONT_DESK_OFFICER' }
  });

  await prisma.visitor.createMany({
    data: [
      {
        fullName: 'Amina Yusuf',
        phone: '08034561234',
        email: 'amina@example.com',
        purpose: 'Project consultation',
        hostName: 'Dr. Adewale',
        badgeNumber: 'FD-DEMO-1001',
        status: 'CHECKED_IN',
        checkIn: new Date()
      },
      {
        fullName: 'Chinedu Okafor',
        phone: '08123456789',
        email: 'chinedu@example.com',
        purpose: 'Document submission',
        hostName: 'Registry Office',
        badgeNumber: 'FD-DEMO-1002',
        status: 'CHECKED_OUT',
        checkIn: new Date(Date.now() - 7200000),
        checkOut: new Date(Date.now() - 3600000)
      }
    ],
    skipDuplicates: true
  });

  await prisma.appointment.createMany({
    data: [
      {
        visitorName: 'Blessing Musa',
        visitorPhone: '09011223344',
        staffAssigned: 'Mrs. N. Ibrahim',
        date: new Date(),
        time: '10:30',
        purpose: 'Admission inquiry',
        status: 'SCHEDULED',
        notes: 'Bring previous academic records.'
      },
      {
        visitorName: 'Emeka Nwosu',
        visitorPhone: '07099887766',
        staffAssigned: 'Mr. K. Bello',
        date: new Date(Date.now() - 86400000),
        time: '14:00',
        purpose: 'Office meeting',
        status: 'COMPLETED',
        notes: 'Meeting completed successfully.'
      }
    ]
  });

  await prisma.inquiry.createMany({
    data: [
      {
        customerName: 'Fatima Ali',
        customerPhone: '08077776666',
        subject: 'Certificate collection',
        description: 'Customer requested the timeline for certificate collection.',
        assignedTo: 'Registry Office',
        status: 'OPEN'
      },
      {
        customerName: 'Samuel Etim',
        customerPhone: '08188889999',
        subject: 'Complaint about delay',
        description: 'Complaint about delayed appointment confirmation.',
        assignedTo: 'Front Desk Officer',
        status: 'RESOLVED',
        response: 'Appointment was confirmed and customer notified.',
        resolvedAt: new Date()
      }
    ]
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('Database seeded. Demo login: admin@frontdesk.local / password123');
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
