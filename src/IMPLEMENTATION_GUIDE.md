# 📘 Eventium - Implementation Guide

This guide provides detailed instructions for implementing backend features and integrating third-party services.

---

## 🗄️ Database Schema (Supabase)

### Tables Structure

#### 1. **users**
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  preferred_language VARCHAR(5) DEFAULT 'en',
  subscription_plan_id UUID REFERENCES subscription_plans(id),
  loyalty_points INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 2. **subscription_plans**
```sql
CREATE TABLE subscription_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  name_ar VARCHAR(100),
  price DECIMAL(10,2) NOT NULL,
  duration VARCHAR(50), -- '3months', '1year', 'lifetime'
  events_limit INTEGER, -- NULL for unlimited
  contacts_limit INTEGER, -- NULL for unlimited
  features JSONB, -- {qrScans: true, analytics: true, ...}
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 3. **events**
```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  title_ar VARCHAR(255),
  description TEXT,
  description_ar TEXT,
  category VARCHAR(50) NOT NULL,
  location VARCHAR(255) NOT NULL,
  venue VARCHAR(255),
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP NOT NULL,
  image_url TEXT,
  organizer_id UUID REFERENCES organizers(id),
  is_upcoming BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  entry_type VARCHAR(20), -- 'free', 'paid', 'private'
  target_audience JSONB,
  schedule JSONB,
  status VARCHAR(20) DEFAULT 'draft', -- 'draft', 'published', 'completed'
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 4. **organizers**
```sql
CREATE TABLE organizers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  website VARCHAR(255),
  description TEXT,
  description_ar TEXT,
  contact_email VARCHAR(255),
  contact_phone VARCHAR(20),
  social_media JSONB, -- {facebook, instagram, twitter, ...}
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 5. **event_registrations**
```sql
CREATE TABLE event_registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  registration_date TIMESTAMP DEFAULT NOW(),
  attendance_status VARCHAR(20) DEFAULT 'registered', -- 'registered', 'attended', 'cancelled'
  qr_code TEXT UNIQUE,
  UNIQUE(user_id, event_id)
);
```

#### 6. **qr_scans**
```sql
CREATE TABLE qr_scans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  exhibitor_id UUID REFERENCES exhibitors(id) ON DELETE CASCADE,
  booth_id VARCHAR(20),
  points_earned INTEGER DEFAULT 10,
  scan_timestamp TIMESTAMP DEFAULT NOW()
);
```

#### 7. **exhibitors**
```sql
CREATE TABLE exhibitors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  logo_url TEXT,
  booth_number VARCHAR(20),
  description TEXT,
  description_ar TEXT,
  promotional_material JSONB,
  contact_info JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 8. **meetings**
```sql
CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  requester_id UUID REFERENCES users(id) ON DELETE CASCADE,
  recipient_id UUID, -- Can be user_id or exhibitor_id
  recipient_type VARCHAR(20), -- 'visitor', 'exhibitor', 'organizer'
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  meeting_date DATE NOT NULL,
  meeting_time TIME NOT NULL,
  duration INTEGER DEFAULT 30, -- in minutes
  location VARCHAR(255),
  meeting_type VARCHAR(20), -- 'in-person', 'virtual'
  status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'confirmed', 'rejected', 'completed'
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### 9. **loyalty_transactions**
```sql
CREATE TABLE loyalty_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  points INTEGER NOT NULL,
  transaction_type VARCHAR(20), -- 'earn', 'redeem'
  description TEXT,
  related_entity_id UUID, -- qr_scan_id or prize_id
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 10. **prizes**
```sql
CREATE TABLE prizes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  name_ar VARCHAR(255),
  description TEXT,
  points_required INTEGER NOT NULL,
  quantity_available INTEGER,
  image_url TEXT,
  status VARCHAR(20) DEFAULT 'active', -- 'active', 'inactive'
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔐 Authentication Flow (OTP)

### 1. **Phone/Email Registration**

```typescript
// Client-side
async function registerUser(phone: string, email: string, fullName: string) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, email, fullName }),
  });
  
  const { otpSent } = await response.json();
  return otpSent;
}
```

```typescript
// Server-side (Supabase Edge Function)
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import Twilio from 'https://esm.sh/twilio@4';

serve(async (req) => {
  const { phone, email, fullName } = await req.json();
  
  // Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  // Store OTP in database with expiry (5 minutes)
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_KEY')!
  );
  
  await supabase.from('otp_codes').insert({
    phone,
    code: otp,
    expires_at: new Date(Date.now() + 5 * 60 * 1000),
  });
  
  // Send OTP via Twilio
  const twilioClient = Twilio(
    Deno.env.get('TWILIO_ACCOUNT_SID'),
    Deno.env.get('TWILIO_AUTH_TOKEN')
  );
  
  await twilioClient.messages.create({
    body: `Your Eventium verification code is: ${otp}`,
    from: Deno.env.get('TWILIO_PHONE_NUMBER'),
    to: phone,
  });
  
  return new Response(JSON.stringify({ otpSent: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
```

### 2. **OTP Verification**

```typescript
// Client-side
async function verifyOTP(phone: string, otp: string) {
  const response = await fetch('/api/auth/verify-otp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, otp }),
  });
  
  const { session, user } = await response.json();
  return { session, user };
}
```

---

## 💳 Payment Integration (Stripe)

### 1. **Create Payment Intent**

```typescript
// Server-side
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function createPaymentIntent(planId: string, userId: string) {
  const plan = await supabase
    .from('subscription_plans')
    .select('*')
    .eq('id', planId)
    .single();
    
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(plan.price * 100), // Convert to cents
    currency: 'usd',
    metadata: {
      plan_id: planId,
      user_id: userId,
    },
  });
  
  return paymentIntent.client_secret;
}
```

### 2. **Handle Webhook**

```typescript
// Stripe webhook handler
export async function handleStripeWebhook(event: Stripe.Event) {
  switch (event.type) {
    case 'payment_intent.succeeded':
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      
      // Update user subscription
      await supabase
        .from('users')
        .update({
          subscription_plan_id: paymentIntent.metadata.plan_id,
        })
        .eq('id', paymentIntent.metadata.user_id);
        
      // Send confirmation email
      await sendConfirmationEmail(paymentIntent.metadata.user_id);
      break;
      
    case 'payment_intent.payment_failed':
      // Handle failed payment
      await notifyPaymentFailure(paymentIntent.metadata.user_id);
      break;
  }
}
```

---

## 📸 Image Upload & Watermarking

### 1. **Upload to Supabase Storage**

```typescript
async function uploadEventImage(file: File, eventId: string) {
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!
  );
  
  // Generate unique filename
  const fileExt = file.name.split('.').pop();
  const fileName = `${eventId}/${Date.now()}.${fileExt}`;
  
  // Upload to storage
  const { data, error } = await supabase.storage
    .from('event-images')
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });
    
  if (error) throw error;
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('event-images')
    .getPublicUrl(fileName);
    
  return publicUrl;
}
```

### 2. **Server-side Watermarking**

```typescript
// Using Sharp library
import sharp from 'sharp';

async function addWatermark(imagePath: string) {
  const watermark = await sharp('watermark.png')
    .resize(200)
    .toBuffer();
    
  await sharp(imagePath)
    .composite([
      {
        input: watermark,
        gravity: 'center',
        blend: 'over',
      },
    ])
    .toFile('watermarked-' + imagePath);
    
  return 'watermarked-' + imagePath;
}
```

### 3. **Image Optimization**

```typescript
async function optimizeImage(file: Buffer): Promise<Buffer> {
  return sharp(file)
    .resize(1920, 1080, {
      fit: 'inside',
      withoutEnlargement: true,
    })
    .jpeg({
      quality: 80,
      progressive: true,
    })
    .toBuffer();
}
```

---

## 📊 Real-time QR Code System

### 1. **Generate QR Codes**

```typescript
import QRCode from 'qrcode';

async function generateBoothQRCode(
  eventId: string,
  exhibitorId: string,
  boothId: string
) {
  const qrData = JSON.stringify({
    eventId,
    exhibitorId,
    boothId,
    timestamp: Date.now(),
  });
  
  const qrCodeUrl = await QRCode.toDataURL(qrData);
  return qrCodeUrl;
}
```

### 2. **QR Scan Handler**

```typescript
async function handleQRScan(
  userId: string,
  qrData: string
) {
  const { eventId, exhibitorId, boothId } = JSON.parse(qrData);
  
  // Check if already scanned
  const { data: existingScan } = await supabase
    .from('qr_scans')
    .select('*')
    .eq('user_id', userId)
    .eq('exhibitor_id', exhibitorId)
    .single();
    
  if (existingScan) {
    throw new Error('Already scanned this booth');
  }
  
  // Record scan
  const { data: scan } = await supabase
    .from('qr_scans')
    .insert({
      user_id: userId,
      event_id: eventId,
      exhibitor_id: exhibitorId,
      booth_id: boothId,
      points_earned: 10,
    })
    .select()
    .single();
    
  // Update loyalty points
  await supabase.rpc('increment_loyalty_points', {
    user_id: userId,
    points: 10,
  });
  
  // Record transaction
  await supabase.from('loyalty_transactions').insert({
    user_id: userId,
    points: 10,
    transaction_type: 'earn',
    description: `QR scan at booth ${boothId}`,
    related_entity_id: scan.id,
  });
  
  return { success: true, pointsEarned: 10 };
}
```

---

## 📧 Email Notifications (SendGrid)

### 1. **Event Registration Confirmation**

```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

async function sendRegistrationEmail(
  userEmail: string,
  userName: string,
  eventDetails: any
) {
  const msg = {
    to: userEmail,
    from: 'noreply@eventium.com',
    templateId: 'd-xxxxxxxxxxxxx', // SendGrid template ID
    dynamicTemplateData: {
      user_name: userName,
      event_title: eventDetails.title,
      event_date: eventDetails.startDate,
      event_location: eventDetails.location,
      qr_code_url: eventDetails.qrCode,
    },
  };
  
  await sgMail.send(msg);
}
```

### 2. **Meeting Confirmation**

```typescript
async function sendMeetingConfirmation(
  meeting: Meeting,
  requester: User,
  recipient: User
) {
  // Send to requester
  await sgMail.send({
    to: requester.email,
    from: 'meetings@eventium.com',
    subject: `Meeting Confirmed - ${meeting.date}`,
    html: `
      <h2>Your meeting has been confirmed!</h2>
      <p>With: ${recipient.fullName}</p>
      <p>Date: ${meeting.date} at ${meeting.time}</p>
      <p>Location: ${meeting.location}</p>
      <a href="https://eventium.com/meetings/${meeting.id}">View Details</a>
    `,
  });
  
  // Send to recipient
  await sgMail.send({
    to: recipient.email,
    from: 'meetings@eventium.com',
    subject: `New Meeting Request from ${requester.fullName}`,
    html: `
      <h2>You have a new meeting request!</h2>
      <p>From: ${requester.fullName}</p>
      <p>Date: ${meeting.date} at ${meeting.time}</p>
      <p>Location: ${meeting.location}</p>
      <a href="https://eventium.com/meetings/${meeting.id}/confirm">Confirm</a>
      <a href="https://eventium.com/meetings/${meeting.id}/reject">Decline</a>
    `,
  });
}
```

---

## 📱 Push Notifications (Firebase)

### 1. **Setup**

```typescript
import admin from 'firebase-admin';

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function sendPushNotification(
  userId: string,
  title: string,
  body: string,
  data?: any
) {
  // Get user FCM token
  const { data: user } = await supabase
    .from('users')
    .select('fcm_token')
    .eq('id', userId)
    .single();
    
  if (!user.fcm_token) return;
  
  const message = {
    notification: {
      title,
      body,
    },
    data,
    token: user.fcm_token,
  };
  
  await admin.messaging().send(message);
}
```

---

## 🔍 Analytics Implementation

### 1. **Track Event Views**

```typescript
async function trackEventView(eventId: string, userId: string) {
  await supabase.from('event_views').insert({
    event_id: eventId,
    user_id: userId,
    viewed_at: new Date(),
  });
}
```

### 2. **Generate Visitor Report**

```typescript
async function generateVisitorReport(eventId: string) {
  const { data: registrations } = await supabase
    .from('event_registrations')
    .select(`
      *,
      users (
        full_name,
        email,
        phone
      ),
      qr_scans (
        booth_id,
        scan_timestamp
      )
    `)
    .eq('event_id', eventId);
    
  const report = registrations.map(reg => ({
    visitor: reg.users.full_name,
    visitDuration: calculateVisitDuration(reg.qr_scans),
    boothsVisited: reg.qr_scans.length,
    engagementLevel: calculateEngagement(reg.qr_scans),
  }));
  
  return report;
}
```

---

## 🚀 Deployment Guide

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Environment Variables (set in Vercel dashboard)
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
VITE_STRIPE_PUBLIC_KEY=your_key
```

### Docker Deployment

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "preview"]
```

---

## 🔧 Maintenance & Monitoring

### Health Checks

```typescript
// API health endpoint
app.get('/api/health', async (req, res) => {
  try {
    // Check database
    await supabase.from('users').select('count').single();
    
    // Check storage
    await supabase.storage.from('event-images').list();
    
    res.json({ status: 'healthy', timestamp: new Date() });
  } catch (error) {
    res.status(500).json({ status: 'unhealthy', error });
  }
});
```

### Error Tracking (Sentry)

```typescript
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

---

## 📚 Additional Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Stripe API Reference](https://stripe.com/docs/api)
- [Twilio SMS Guide](https://www.twilio.com/docs/sms)
- [SendGrid Email API](https://sendgrid.com/docs/api-reference/)
- [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging)

---

**For questions or support, contact: dev@eventium.com**
