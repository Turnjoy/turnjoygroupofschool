# TurnJoy Group of Schools - Landing Page

A premium, modern web interface for the TurnJoy Group of Schools, built with Next.js 14, TypeScript, and TailwindCSS.

## Features

### Multi-Tenant Routing Structure
- **Main Landing Page**: `/school/turnjoy` - The flagship school website
- **Portal Login**: `/school/turnjoy/login` - Student and parent authentication
- **Staff Admin**: `/school/turnjoy/admin` - Staff and administrator access

### Landing Page Sections

1. **Navigation Bar**
   - School name "TurnJoy Group of Schools" with logo
   - "Portal Login" button linking to `/school/turnjoy/login`
   - "Staff Admin" button linking to `/school/turnjoy/admin`

2. **Hero Banner**
   - Professional gradient background with decorative elements
   - Headline: "Nurturing Excellence in Knowledge and Character"
   - Statistics showcase (28+ years, 5000+ students, 98% graduation rate, 150+ staff)
   - "Admission Guidelines" call-to-action button
   - "Explore Our Programs" secondary button

3. **School Sections Info**
   - **Primary Wing**: Playgroup to Primary 6
     - Early literacy and numeracy development
     - Creative arts and physical education
     - Social-emotional learning
     - Basic STEM introduction
   - **Secondary Wing**: JSS 1 to SSS 3
     - Science Track (Physics, Chemistry, Biology, Mathematics)
     - Commercial Track (Accounting, Economics, Business Studies)
     - Humanities Track (Literature, History, Government, Languages)

4. **Features Highlight**
   - Flexible Termly Installment Payment Plans
   - Offline-Ready Digital Classrooms
   - Parent Mobile App
   - Secure Learning Environment
   - 24/7 Learning Access
   - Dedicated Student Support

5. **Footer**
   - School information and contact details
   - Quick links and portal navigation
   - Social media links
   - Copyright information

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
   - Main page: `http://localhost:3000`
   - School landing page: `http://localhost:3000/school/turnjoy`
   - Login portal: `http://localhost:3000/school/turnjoy/login`
   - Admin portal: `http://localhost:3000/school/turnjoy/admin`

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
turnjoy_group/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and Tailwind directives
│   │   ├── layout.tsx            # Root layout with metadata
│   │   ├── page.tsx              # Home page with navigation link
│   │   └── school/
│   │       └── turnjoy/
│   │           ├── page.tsx      # Main school landing page
│   │           ├── login/
│   │           │   └── page.tsx # Portal login page
│   │           └── admin/
│   │               └── page.tsx  # Staff admin page
│   └── components/
│       ├── Navigation.tsx        # Top navigation bar
│       ├── HeroBanner.tsx        # Hero section with stats
│       ├── SchoolSections.tsx    # Primary/Secondary wing info
│       ├── FeaturesHighlight.tsx # Features showcase
│       └── Footer.tsx            # Footer with links
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Customization

### Colors
The project uses custom color schemes defined in `tailwind.config.ts`:
- `primary`: Blue color palette (primary-50 to primary-900)
- `accent`: Amber/gold color palette (accent-50 to accent-900)

### Routing
The multi-tenant structure is implemented using Next.js App Router's file-based routing. To add more school tenants:
1. Create a new folder under `src/app/school/[school-name]`
2. Add a `page.tsx` file with the school's content
3. The route will automatically be available at `/school/[school-name]`

## Future Enhancements

- [ ] Connect to actual LMS backend API
- [ ] Implement authentication for login/admin portals
- [ ] Add dynamic content management
- [ ] Integrate payment gateway for installment plans
- [ ] Add offline service worker for digital classrooms
- [ ] Implement parent mobile app API endpoints
- [ ] Add multilingual support
- [ ] Create admin dashboard for content management

## License

Proprietary - TurnJoy Group of Schools
