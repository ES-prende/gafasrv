# SILUETA - Complete Development Blueprint

**Project**: SILUETA - Hybrid Virtual Wardrobe Platform  
**Timeline**: 8 weeks  
**Model**: Hybrid (B2C SaaS + B2B API/SDK)  
**Languages**: English, Spanish, French  
**Launch**: Closed Beta (invite-only)  
**Success Metrics**: 100 active users, NPS > 45  
**Tech Lead**: Claude (autonomous development with supervisor approval)  

---

## 1. VISION & SUCCESS METRICS

### **Vision Statement**
SILUETA is an AI-powered virtual wardrobe platform that lets users scan their body once, upload their clothing, and get intelligent outfit recommendations with realistic try-on visualization. Available as SaaS for consumers and as an API/SDK for fashion retailers.

**Tagline**: "Your Shape, Your Style"

### **Success Metrics (Week 8)**

| Metric | Target | Validation |
|--------|--------|-----------|
| **Active Users** | 100 | Users completing full onboarding |
| **NPS Score** | > 45 | In-app survey |
| **Try-On Completion** | 70%+ | Users who upload clothes + try-on |
| **Feature Adoption** | Try-on (80%), Recommendations (60%), Sharing (40%) | GA events |
| **Closed Beta Invites Sent** | 150 | Tracked in database |
| **Bugs Fixed** | > 95% | Critical/High priority only |

---

## 2. TECH STACK + RATIONALE

### **Tech Stack Table**

| Layer | Technology | Why This Choice |
|-------|-----------|-----------------|
| **Frontend** | Next.js 15 (App Router) | Full-stack, TypeScript-first, Vercel deployment |
| **3D Rendering** | Three.js | Larger community, more examples |
| **Body Scanning** | MediaPipe Pose + SMPL | Open-source, fast (<5s per photo) |
| **Clothing Detection** | YOLOv8 + OpenCV | Automated, 90%+ accuracy |
| **Backend Processing** | FastAPI (Python) | Async, better ML support |
| **Database** | PostgreSQL (Supabase EU) | ACID compliance, GDPR-ready |
| **ORM** | Prisma | Type-safe, migrations |
| **Auth** | Clerk | OAuth + MFA, GDPR-ready |
| **File Storage** | AWS S3 EU (ireland) | Direct control, GDPR EU residency |
| **IA Recommendations** | Claude API | Better reasoning, context window |
| **Mobile** | React Native (Expo) | Shared JS codebase |
| **Hosting (Web)** | Vercel | Auto-scaling, native Next.js support |
| **Hosting (Backend)** | Railway | Docker-friendly, EU deployment |

---

## 3. DIRECTORY STRUCTURE

```
silueta/
├── apps/
│   ├── web/                    # Next.js 15 SaaS
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── sign-up/page.tsx
│   │   │   │   ├── sign-in/page.tsx
│   │   │   │   └── layout.tsx
│   │   │   ├── (app)/          # Protected routes
│   │   │   │   ├── dashboard/page.tsx
│   │   │   │   ├── onboarding/
│   │   │   │   │   ├── body-scan/page.tsx      # Week 2
│   │   │   │   │   ├── clothing-upload/page.tsx # Week 3
│   │   │   │   │   └── layout.tsx
│   │   │   │   ├── wardrobe/page.tsx
│   │   │   │   ├── try-on/page.tsx
│   │   │   │   ├── recommendations/page.tsx
│   │   │   │   ├── social/page.tsx
│   │   │   │   ├── settings/page.tsx
│   │   │   │   └── layout.tsx
│   │   │   ├── (marketing)/
│   │   │   │   ├── page.tsx    # Landing
│   │   │   │   └── layout.tsx
│   │   │   ├── api/
│   │   │   │   ├── auth/
│   │   │   │   ├── upload/
│   │   │   │   ├── wardrobe/
│   │   │   │   ├── try-on/
│   │   │   │   ├── recommendations/
│   │   │   │   └── webhooks/
│   │   │   ├── layout.tsx
│   │   │   └── globals.css
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── onboarding/
│   │   │   ├── wardrobe/
│   │   │   ├── try-on/
│   │   │   ├── recommendations/
│   │   │   ├── social/
│   │   │   └── shared/
│   │   ├── lib/
│   │   │   ├── auth/
│   │   │   ├── api/
│   │   │   ├── storage/
│   │   │   ├── three/
│   │   │   ├── utils/
│   │   │   ├── hooks/
│   │   │   └── types/
│   │   ├── __tests__/
│   │   ├── .env.example
│   │   ├── next.config.js
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   ├── mobile/                 # React Native (Expo)
│   │   ├── app/
│   │   ├── components/
│   │   ├── lib/
│   │   ├── app.json
│   │   └── package.json
│   │
│   └── docs/                   # API Documentation
│       ├── api-overview.md
│       ├── endpoints.md
│       └── sdk-integration.md
│
├── backend/                    # FastAPI (Python)
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── dependencies.py
│   │   ├── routers/
│   │   │   ├── body_scanning.py
│   │   │   ├── clothing_detection.py
│   │   │   ├── recommendations.py
│   │   │   └── avatar.py
│   │   ├── services/
│   │   │   ├── media_pipe_service.py
│   │   │   ├── yolo_service.py
│   │   │   ├── smpl_service.py
│   │   │   ├── claude_service.py
│   │   │   └── s3_service.py
│   │   ├── models/
│   │   ├── ml/
│   │   ├── utils/
│   │   └── tests/
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .env.example
│   └── README.md
│
├── packages/
│   ├── shared-types/           # Shared TypeScript types
│   └── sdk/                    # npm package for retailers
│
├── infra/
│   ├── docker/
│   ├── terraform/
│   └── scripts/
│
├── .github/
│   └── workflows/              # CI/CD
│
└── README.md
```

---

## 4. DATA MODELS / SQL SCHEMAS

### **Core Tables (Supabase PostgreSQL EU)**

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  preferred_language VARCHAR(10) DEFAULT 'en',
  body_scan_completed BOOLEAN DEFAULT FALSE,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Body Measurements
CREATE TABLE body_measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scan_date TIMESTAMP DEFAULT now(),
  photo_url TEXT NOT NULL,
  avatar_mesh_url TEXT,
  height DECIMAL(5, 2),
  chest DECIMAL(5, 2),
  waist DECIMAL(5, 2),
  hips DECIMAL(5, 2),
  confidence_score DECIMAL(3, 2),
  scan_quality VARCHAR(20)
);

-- Wardrobe Items
CREATE TABLE wardrobe_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  category VARCHAR(50) NOT NULL,
  type VARCHAR(100),
  color VARCHAR(50),
  season VARCHAR(50),
  photo_url TEXT NOT NULL,
  clothing_mesh_url TEXT,
  size_label VARCHAR(10),
  brand VARCHAR(100),
  created_at TIMESTAMP DEFAULT now()
);

-- Outfits
CREATE TABLE outfits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255),
  top_item_id UUID REFERENCES wardrobe_items(id),
  bottom_item_id UUID REFERENCES wardrobe_items(id),
  shoes_item_id UUID REFERENCES wardrobe_items(id),
  hairstyle_id VARCHAR(50),
  makeup_id VARCHAR(50),
  occasion VARCHAR(100),
  weather_condition VARCHAR(50),
  ai_suggested BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now()
);

-- Outfit Recommendations
CREATE TABLE outfit_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  outfit_id UUID REFERENCES outfits(id),
  context_json JSONB,
  user_rating INTEGER,
  created_at TIMESTAMP DEFAULT now()
);

-- Smart Alerts
CREATE TABLE smart_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  alert_type VARCHAR(50),
  message TEXT,
  severity VARCHAR(20),
  dismissed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT now()
);

-- Social Features
CREATE TABLE user_follows (
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(follower_id, following_id)
);

CREATE TABLE outfit_shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  outfit_id UUID REFERENCES outfits(id) ON DELETE CASCADE,
  shared_by_user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  share_token VARCHAR(255) UNIQUE NOT NULL,
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT now()
);

-- API Keys (for retailers)
CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  retailer_name VARCHAR(255),
  key_hash VARCHAR(255) UNIQUE NOT NULL,
  scopes TEXT[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT now()
);
```

---

## 5. API ENDPOINTS

### **Authentication**
```
GET    /api/auth/user              # Get current user
POST   /api/auth/sign-out          # Sign out
DELETE /api/auth/account           # Delete account (GDPR)
```

### **Body Scanning (Week 2)**
```
POST   /api/upload/body-scan       # Upload body photo
GET    /api/avatar/{userId}        # Get user's 3D avatar
PUT    /api/body-measurements      # Update measurements
```

### **Wardrobe (Week 3)**
```
POST   /api/wardrobe               # Add clothing item
GET    /api/wardrobe               # List wardrobe
GET    /api/wardrobe/{itemId}      # Get item details
PUT    /api/wardrobe/{itemId}      # Update item
DELETE /api/wardrobe/{itemId}      # Delete item
POST   /api/upload/clothing        # Upload clothing photo
```

### **Try-On (Week 4)**
```
POST   /api/try-on                 # Create outfit
GET    /api/try-on/{outfitId}      # Get outfit details
DELETE /api/try-on/{outfitId}      # Delete outfit
POST   /api/try-on/{outfitId}/save # Save outfit
```

### **Recommendations (Week 4)**
```
POST   /api/recommendations        # Get outfit suggestion
GET    /api/recommendations/history # Recommendation history
```

### **Organization (Week 5)**
```
GET    /api/wardrobe/stats         # Inventory stats
GET    /api/wardrobe/alerts        # Smart alerts
PUT    /api/wardrobe/organize      # Bulk categorize
```

### **Social (Week 6)**
```
POST   /api/social/share/{outfitId}  # Generate share link
GET    /api/social/share/{token}     # View shared outfit
POST   /api/social/follow/{userId}   # Follow user
GET    /api/social/profile/{userId}  # Get user profile
POST   /api/social/comments          # Post comment
POST   /api/social/likes/{outfitId}  # Like outfit
```

---

## 6. FRONTEND COMPONENTS (Key Components)

### **Component Tree**
```
App
├── (auth layout)
│   ├── SignUpPage
│   ├── SignInPage
│   └── ForgotPasswordPage
├── (app layout)
│   ├── DashboardPage
│   ├── OnboardingFlow
│   │   ├── BodyScanPage
│   │   ├── ClothingUploadPage
│   │   └── OrganizationPage
│   ├── WardrobePage
│   ├── TryOnPage (Three.js avatar viewer)
│   ├── RecommendationsPage
│   ├── OrganizerPage
│   ├── SocialPage
│   └── SettingsPage
└── (marketing layout)
    ├── LandingPage
    └── FeaturesPage
```

### **AvatarViewer Component (Week 4 - Critical)**
```typescript
// apps/web/components/try-on/avatar-viewer.tsx
'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function AvatarViewer({
  avatarMeshUrl: string,
  clothingMeshUrls?: string[],
  lighting?: 'studio' | 'natural'
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Setup Three.js scene
    // Load avatar mesh
    // Load clothing meshes
    // Animate
  }, [avatarMeshUrl, clothingMeshUrls])

  return <div ref={containerRef} style={{ width: '100%', height: '600px' }} />
}
```

---

## 7. DESIGN SYSTEM

### **Colors (SILUETA Brand)**
```css
--color-black: #000000
--color-white: #ffffff
--color-charcoal: #36454f
--color-gray-light: #f5f1e8 (Cream)
--color-gray-medium: #bdbdbd
--color-teal: #005662 (Accent)
```

### **Typography**
```
Font: Inter (primary), Fraunces (headlines)
H1: 3.5rem (700 weight)
H2: 2.5rem (700 weight)
Body: 1rem (400 weight)
Caption: 0.75rem (400 weight)
```

### **Spacing Scale**
```
0: 0
2: 0.5rem (8px)
4: 1rem (16px)
6: 1.5rem (24px)
8: 2rem (32px)
```

---

## 8. AUTH & PERMISSIONS

### **Auth Flow (Clerk)**
- User signs up → Clerk OAuth → User created in Supabase → Redirect to dashboard
- Protected routes via Next.js middleware
- Session stored in httpOnly cookies

### **RBAC (Role-Based Access Control)**
```typescript
type UserRole = 'user' | 'beta_tester' | 'retailer' | 'admin'

const PERMISSIONS = {
  'user': ['read:own_wardrobe', 'create:outfits'],
  'retailer': ['read:api_docs', 'create:api_key'],
  'admin': ['*']
}
```

---

## 9. ENVIRONMENT VARIABLES

### **.env.example (Web)**
```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
DATABASE_URL=postgresql://...
SUPABASE_URL=https://...
SUPABASE_ANON_KEY=...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=silueta-eu
NEXT_PUBLIC_API_BASE_URL=https://api.silueta.app
ANTHROPIC_API_KEY=sk-ant-...
```

### **.env.example (Backend)**
```bash
DATABASE_URL=postgresql://...
ANTHROPIC_API_KEY=sk-ant-...
AWS_REGION=eu-west-1
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=silueta-eu
REDIS_URL=redis://...
STRIPE_SECRET_KEY=sk_test_...
```

---

## 10. DEPLOYMENT

### **Web (Vercel)**
```bash
vercel deploy --prod
```

### **Backend (Railway)**
```bash
# Auto-deploy via GitHub integration
# Docker-based deployment
```

### **Database (Supabase EU)**
```bash
# PostgreSQL hosted in Dublin (EU)
npx prisma migrate deploy
```

### **Storage (AWS S3 EU)**
```bash
aws s3 mb s3://silueta-eu --region eu-west-1
```

---

## 11. TESTING STRATEGY

### **Unit Tests (Jest/Vitest)**
```typescript
describe('validation', () => {
  it('should validate email', () => {
    expect(validateEmail('user@example.com')).toBe(true)
  })
})
```

### **Integration Tests (API)**
```typescript
test('upload body scan', async () => {
  const response = await client.post('/api/upload/body-scan', {
    file: photoBuffer
  })
  expect(response.status).toBe(200)
})
```

### **E2E Tests (Playwright)**
```typescript
test('complete onboarding', async ({ page }) => {
  await page.goto('/sign-up')
  await page.fill('[name="email"]', 'test@example.com')
  // ... rest of flow
})
```

### **Test Commands**
```bash
pnpm test:unit           # Unit tests
pnpm test:integration    # API tests
pnpm test:e2e            # End-to-end
pnpm test:coverage       # With coverage
```

---

## 12. BUILD ORDER (8 WEEKS - Detailed)

### **WEEK 1: Foundation & Authentication**
**Days 1-2**: Setup Next.js, FastAPI, Supabase, Clerk, GitHub Actions
**Days 3-5**: Auth flow, user creation, dashboard skeleton
**Days 5-7**: Landing page, error boundaries

**Deliverable**: Users can sign up, sign in, see dashboard ✅

---

### **WEEK 2: Body Scanning** ⭐ Priority
**Days 1-2**: MediaPipe + SMPL setup
**Days 2-4**: Body photo upload, avatar generation
**Days 4-5**: Database + S3 storage
**Days 5-7**: Testing, UI polish, measurements

**Deliverable**: Users upload photo → see 3D avatar with measurements ✅

**KPI**: 80% users complete body scan with confidence > 0.85

---

### **WEEK 3: Clothing Detection & Wardrobe**
**Days 1-2**: YOLOv8 integration
**Days 2-4**: Clothing upload, detection
**Days 4-5**: Wardrobe database, list UI
**Days 5-7**: Filters, search, optimization

**Deliverable**: Users have organized wardrobe with 10+ items ✅

**KPI**: 70% of users upload 5+ items

---

### **WEEK 4: Try-On & IA Recommendations** ⭐ MVP Core
**Days 1-2**: 3D clothing meshes
**Days 2-3**: AvatarViewer (Three.js)
**Days 3-4**: Claude API integration
**Days 4-5**: Outfit save feature
**Days 5-7**: Performance testing, mobile

**Deliverable**: Users create try-on outfit, get AI suggestions ✅

**KPI**: 80% try-on < 3s, 60% recommendation satisfaction

---

### **WEEK 5: Organization, Alerts & Hairstyles/Makeup**
**Days 1-2**: 3D hairstyle & makeup library
**Days 2-3**: UI pickers
**Days 3-4**: Smart alerts
**Days 4-5**: Organization features
**Days 5-7**: Testing, refinement

**Deliverable**: Full organization, alerts, hairstyles/makeup ✅

**KPI**: 70% hairstyle satisfaction, 50% act on alerts

---

### **WEEK 6: Social & Mobile App (Native)**
**Days 1-2**: Social backend (follows, shares, comments)
**Days 1-2 (Parallel)**: React Native setup
**Days 3-4**: Social UI (web) + Mobile UI
**Days 4-5**: Testing on devices
**Days 5-7**: App store prep, push notifications

**Deliverable**: iOS/Android apps installable, social live ✅

**KPI**: 40% share outfit, 30% follow someone

---

### **WEEK 7: Smart Glasses SDK & Launch**
**Days 1-2**: SDK architecture, OAuth flow
**Days 2-3**: Retailer integration docs
**Days 3-4**: Closed beta (150 users invited)
**Days 4-5**: Bug fixes, optimization
**Days 5-6**: Monitoring, Sentry, Datadog
**Days 6-7**: v0.1.0 release, SDK to npm

**Deliverable**: 100 active beta users, SDK published ✅

**KPI**: 100 users, NPS > 45, 99.9% uptime

---

### **WEEK 8: Polish & Optimization**
- Bug fixes from Week 7 feedback
- Performance tuning (Lighthouse 90+)
- Documentation updates
- Community engagement (Discord)

---

## 13. EDGE CASES & ERROR HANDLING

### **Body Scanning**
```typescript
if (confidenceScore < 0.75) {
  throw new BadPhotoQualityError('Try again with better lighting')
}

if (detectedOcclusion > 0.2) {
  throw new OccludedBodyError('Body partially obstructed')
}
```

### **Try-On**
```typescript
if (itemChestWidth > avatarChest * 1.3) {
  fitAccuracy = 'too_tight'
  suggestion = 'This item is too tight'
}

if (!clothingMesh) {
  fallback = 'generic_shape'
  warning = 'Detailed 3D unavailable'
}
```

### **Global Error Handler**
```typescript
export function handleError(error: unknown) {
  if (error instanceof AppError) {
    return {
      message: error.userMessage,
      code: error.code,
      statusCode: error.statusCode
    }
  }
  return {
    message: 'Something went wrong',
    code: 'UNKNOWN_ERROR',
    statusCode: 500
  }
}
```

---

## 14. PERFORMANCE CONSIDERATIONS

### **Targets**
| Metric | Target | Tool |
|--------|--------|------|
| Lighthouse | 90+ | Google Lighthouse |
| FCP | < 1.5s | Web Vitals |
| LCP | < 2.5s | Web Vitals |
| Three.js FPS | 60 | requestAnimationFrame |
| Avatar Load | < 3s | Custom metric |
| API Response | < 500ms | Datadog APM |

### **Optimization**
- Image optimization (Sharp, WebP)
- 3D LOD system (high/medium/low poly)
- Code splitting (dynamic imports)
- Database indexing
- Redis caching

---

## 15. FUTURE IMPROVEMENTS (Post-MVP)

### **v1.1**
- AR filter on mobile
- Voice commands
- Climate-aware recommendations
- Subscription tiers

### **v1.2**
- Sustainability score
- Budget tracking
- Retailer partnerships
- Virtual styling appointments

### **v2.0**
- Metaverse wardrobe
- Marketplace for outfits
- Advanced body tracking
- AI personal shopper

---

## 16. GLOSSARY

| Term | Definition |
|------|-----------|
| **Avatar** | 3D digital model of user's body |
| **Try-On** | Visualizing clothing on avatar |
| **MediaPipe** | Google's pose estimation library |
| **SMPL** | 3D human body model |
| **YOLO** | Object detection for clothing |
| **GLB** | 3D mesh format (glTF binary) |
| **Confidence Score** | Accuracy of AI detection (0.0-1.0) |
| **SDK** | Software Development Kit for retailers |
| **RLS** | Row Level Security (Supabase GDPR) |
| **NPS** | Net Promoter Score (-100 to +100) |
| **FPS** | Frames Per Second (3D smoothness) |

---

## QUICK START COMMANDS

```bash
# Setup
git clone <repo>
cd silueta
pnpm install

# Frontend
cd apps/web && pnpm dev  # http://localhost:3000

# Backend
cd backend && python -m uvicorn app.main:app --reload  # http://localhost:8000

# Database
npx prisma migrate dev

# Tests
pnpm test:unit
pnpm test:e2e

# Deploy
vercel deploy --prod  # Web
# Railway auto-deploys backend
```

---

**BLUEPRINT COMPLETE AND READY FOR DEVELOPMENT** 🚀
