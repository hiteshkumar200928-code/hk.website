import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Storage directory & file path
const DATA_DIR = path.join(process.cwd(), 'data_storage');
const REPLIES_FILE = path.join(DATA_DIR, 'replies.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export interface StoredReply {
  id: string;
  senderName: string;
  friendId?: string;
  passcodeUsed: string;
  message: string;
  createdAt: string;
  read: boolean;
  emailSent?: boolean;
}

// Initial sample or empty list
function loadReplies(): StoredReply[] {
  try {
    if (fs.existsSync(REPLIES_FILE)) {
      const data = fs.readFileSync(REPLIES_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading replies file:', err);
  }
  return [];
}

function saveReplies(replies: StoredReply[]) {
  try {
    fs.writeFileSync(REPLIES_FILE, JSON.stringify(replies, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing replies file:', err);
  }
}

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// 1. Health check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString() });
});

// 2. GET all replies
app.get('/api/replies', (req: Request, res: Response) => {
  const replies = loadReplies();
  res.json({ success: true, count: replies.length, replies });
});

// 3. POST submit reply from a friend (saves directly to Admin DB)
app.post('/api/replies', async (req: Request, res: Response) => {
  try {
    const { senderName, passcode, message, friendId } = req.body;

    if (!senderName || !senderName.trim()) {
      return res.status(400).json({ success: false, error: 'Sender name is required' });
    }
    if (!passcode || !passcode.trim()) {
      return res.status(400).json({ success: false, error: 'Passcode is required' });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: 'Reply message text is required' });
    }

    const newReply: StoredReply = {
      id: 'rep_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      senderName: senderName.trim(),
      friendId: friendId || undefined,
      passcodeUsed: passcode.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
      read: false,
      emailSent: false,
    };

    // Save permanently to storage
    const replies = loadReplies();
    replies.unshift(newReply);
    saveReplies(replies);

    console.log(`[NEW REPLY SAVED TO ADMIN] From: ${newReply.senderName} (${newReply.passcodeUsed}) | Message: ${newReply.message}`);

    return res.status(201).json({
      success: true,
      message: 'Reply sent successfully and saved to Hitesh Admin Panel!',
      reply: newReply,
    });
  } catch (err: any) {
    console.error('Error saving reply:', err);
    return res.status(500).json({ success: false, error: 'Failed to save reply' });
  }
});

// 4. POST verify admin password (must be 'hk' or 'HK')
app.post('/api/admin/auth', (req: Request, res: Response) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ success: false, error: 'Password required' });
  }

  const cleanPass = password.toString().trim().toLowerCase();
  if (cleanPass === 'hk') {
    return res.json({
      success: true,
      authenticated: true,
      role: 'ADMIN_HITESH',
      token: 'hk_admin_authenticated_' + Date.now(),
    });
  } else {
    return res.status(401).json({ success: false, error: 'Incorrect Admin Password!' });
  }
});

// 5. PATCH mark reply as read
app.patch('/api/replies/:id/read', (req: Request, res: Response) => {
  const { id } = req.params;
  const replies = loadReplies();
  const reply = replies.find((r) => r.id === id);

  if (!reply) {
    return res.status(404).json({ success: false, error: 'Reply not found' });
  }

  reply.read = true;
  saveReplies(replies);
  res.json({ success: true, reply });
});

// 6. DELETE a reply
app.delete('/api/replies/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  let replies = loadReplies();
  const initialLength = replies.length;
  replies = replies.filter((r) => r.id !== id);

  if (replies.length === initialLength) {
    return res.status(404).json({ success: false, error: 'Reply not found' });
  }

  saveReplies(replies);
  res.json({ success: true, message: 'Reply deleted' });
});

// 7. POST clear all replies
app.post('/api/admin/clear-all', (req: Request, res: Response) => {
  const { password } = req.body;
  if (password?.toString().trim().toLowerCase() !== 'hk') {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }

  saveReplies([]);
  res.json({ success: true, message: 'All replies cleared' });
});

// -------------------------------------------------------------
// VITE SPA MIDDLEWARE INTEGRATION
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Cyber Full-Stack Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
