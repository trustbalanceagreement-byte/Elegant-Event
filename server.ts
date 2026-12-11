import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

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

function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function validateEnquiry(body: EnquiryPayload): {
  valid: boolean;
  errors: Record<string, string>;
  data?: Omit<StoredEnquiry, 'id' | 'submittedAt'>;
} {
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
    return {valid: false, errors};
  }

  return {
    valid: true,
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

async function saveEnquiry(record: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok', service: 'Elegant Event API'});
  });

  app.post('/api/enquiries', async (req, res) => {
    const validation = validateEnquiry(req.body as EnquiryPayload);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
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
      await saveEnquiry(record);
      res.status(201).json({
        success: true,
        referenceId: record.id,
        submittedAt: record.submittedAt,
        customerName: record.customerName,
        eventType: record.eventType,
      });
    } catch (error) {
      console.error('Failed to persist enquiry:', error);
      res.status(500).json({
        error: 'We could not record your enquiry right now. Please call us directly at +91 89102 82491.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Elegant Event server listening on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}
