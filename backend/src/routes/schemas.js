import { z } from 'zod';

const id = z.object({ id: z.string().min(1) });
const text = z.string().trim().min(2);
const phone = z.string().trim().min(7);
const optionalEmail = z.string().email().optional().or(z.literal(''));

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6)
  })
});

export const visitorSchema = z.object({
  body: z.object({
    fullName: text,
    phone,
    email: optionalEmail,
    purpose: text,
    hostName: text,
    status: z.enum(['PENDING', 'CHECKED_IN', 'CHECKED_OUT']).optional()
  })
});

export const appointmentSchema = z.object({
  body: z.object({
    visitorName: text,
    visitorPhone: phone,
    staffAssigned: text,
    date: z.string().min(10),
    time: z.string().min(4),
    purpose: text,
    status: z.enum(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW']).optional(),
    notes: z.string().optional().or(z.literal(''))
  })
});

export const appointmentStatusSchema = z.object({
  params: id,
  body: z.object({
    status: z.enum(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW', 'ARCHIVED'])
  })
});

export const inquirySchema = z.object({
  body: z.object({
    customerName: text,
    customerPhone: phone,
    subject: text,
    description: z.string().trim().min(5),
    assignedTo: text,
    status: z.enum(['OPEN', 'IN_PROGRESS', 'RESOLVED']).optional(),
    response: z.string().optional().or(z.literal(''))
  })
});

export const resolveInquirySchema = z.object({
  params: id,
  body: z.object({
    response: z.string().trim().min(3)
  })
});

export const idSchema = z.object({ params: id });
