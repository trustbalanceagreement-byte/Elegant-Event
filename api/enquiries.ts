import type {IncomingMessage, ServerResponse} from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

interface EnquiryPayload {
  customerName?: unknown;
  phone?: unknown;
  email?: unknown;
  weddingDate?: unknown;
  eventType?: unknown;
  budget?: unknown;
  message?: unknown;
}

interface StoredEnquiry {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  weddingDate: string;
  eventType: string;
  budget: string;
  message: string;
  submittedAt: string;
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validateEnquiry(body: EnquiryPayload) {
  const errors: Record<string, string> = {};

  const customerName = sanitizeString(body.customerName, 120);
  const phone = sanitizeString(body.phone, 30);
  const email = sanitizeString(body.email, 160);
  const weddingDate = sanitizeString(body.weddingDate, 40);
  const eventType = sanitizeString(body.eventType, 100);
  const budget = sanitizeString(body.budget, 80);
  const message = sanitizeString(body.message, 2500);

  if (customerName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!weddingDate || Number.isNaN(Date.parse(weddingDate))) {
    errors.weddingDate = 'Please select a valid event or wedding date.';
  }

  if (!eventType) {
    errors.eventType = 'Please select the type of celebration.';
  }

  if (!budget) {
    errors.budget = 'Please select an estimated budget range.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a few details about your celebration (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return {valid: false as const, errors};
  }

  return {
    valid: true as const,
    errors: {},
    data: {
      customerName,
      phone,
      email,
      weddingDate,
      eventType,
      budget,
      message,
    },
  };
}

async function readJsonBody(req: ApiRequest): Promise<EnquiryPayload> {
  if (req.body && typeof req.body === 'object') {
    return req.body as EnquiryPayload;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as EnquiryPayload;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as EnquiryPayload;
}

export default async function handler(req: ApiRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {error: 'Method not allowed'});
    return;
  }

  let body: EnquiryPayload;
  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, {error: 'Invalid JSON request payload.'});
    return;
  }

  const validation = validateEnquiry(body);
  if (!validation.valid || !validation.data) {
    sendJson(res, 400, {
      error: 'Validation failed. Please review the highlighted fields.',
      fields: validation.errors,
    });
    return;
  }

  const referenceSuffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  const record: StoredEnquiry = {
    id: `EE-${new Date().getFullYear()}-${referenceSuffix}`,
    ...validation.data,
    submittedAt: new Date().toISOString(),
  };

  try {
    const tmpFile = path.join('/tmp', 'elegant-event-enquiries.json');
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(tmpFile, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }
    existing.push(record);
    await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Non-fatal /tmp write warning:', err);
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(record),
      });
    } catch (err) {
      console.error('Optional enquiry webhook delivery failed:', err);
    }
  }

  sendJson(res, 201, {
    success: true,
    referenceId: record.id,
    submittedAt: record.submittedAt,
    customerName: record.customerName,
    eventType: record.eventType,
  });
}
