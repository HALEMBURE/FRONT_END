# MedVision AI - Complete Setup Guide

## Quick Start (5 Minutes)

### Step 1: Install Node.js
If you haven't already installed Node.js:
1. Visit https://nodejs.org
2. Download LTS version (20.x or newer)
3. Run the installer and follow the prompts

### Step 2: Install Dependencies
```bash
cd c:\Users\scrim\Documents\hackathon_F
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open in Browser
Navigate to: **http://localhost:3000**

## Detailed Setup Instructions

### Prerequisites Verification

Check if Node.js is installed:
```bash
node --version
npm --version
```

You should see version numbers like:
- Node: v20.x.x or higher
- npm: 9.x.x or higher

### Full Installation Process

1. **Navigate to Project Directory**
   ```bash
   cd c:\Users\scrim\Documents\hackathon_F
   ```

2. **Install All Dependencies**
   ```bash
   npm install
   ```
   This will install:
   - React 18
   - Next.js 14
   - TypeScript
   - Tailwind CSS
   - shadcn/ui components
   - Lucide icons
   - Recharts
   - And all other dependencies

3. **Verify Installation**
   ```bash
   npm list react next typescript --depth=0
   ```

### Running the Application

#### Development Mode (with Hot Reload)
```bash
npm run dev
```
- Server runs on: http://localhost:3000
- Changes auto-reload in browser
- Best for development and testing

#### Production Build
```bash
npm run build
```
Creates optimized production build in `.next/` directory.

#### Production Server
```bash
npm start
```
Runs the production-optimized version.

## Project Structure Overview

```
hackathon_F/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── page.tsx           # Dashboard
│   └── [route]/           # Other pages
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   └── medical/          # Medical imaging components
├── lib/                  # Utilities and services
│   └── services/         # API service layer
├── public/               # Static files
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind config
├── next.config.js        # Next.js config
└── README.md             # Documentation
```

## Application Pages

Access these pages after starting the dev server:

| Page | URL | Description |
|------|-----|-------------|
| Dashboard | http://localhost:3000 | MRI Intelligence Center |
| MRI Studies | http://localhost:3000/studies | Study management |
| Dataset Explorer | http://localhost:3000/dataset | Dataset analysis |
| Preprocessing | http://localhost:3000/preprocessing | MRI preprocessing |
| Enhancement | http://localhost:3000/enhancement | AI enhancement |
| Segmentation | http://localhost:3000/segmentation | ROI segmentation |
| Results | http://localhost:3000/results | Results & evaluation |
| Performance | http://localhost:3000/performance | System monitoring |
| Reports | http://localhost:3000/reports | Report center |
| Settings | http://localhost:3000/settings | Application settings |

## Features by Page

### Dashboard
- Key performance metrics
- AI workflow visualization
- Weekly activity charts
- Active studies table

### MRI Studies
- Search and filter studies
- View detailed study information
- Filter by MRI type, modality, status

### Dataset Explorer
- Browse MRI samples
- Dataset statistics
- Resolution and modality distribution
- Sample viewer with slice navigation

### Preprocessing
- Configure preprocessing operations
- Before/after comparison
- Real-time property metrics
- Run preprocessing with simulation

### Enhancement
- Select AI enhancement models
- Advanced comparison viewer (split/overlay/side-by-side)
- 13+ quality metrics
- Processing timeline

### ROI Segmentation
- Choose segmentation models
- ROI class management
- Segmentation visualization
- Performance metrics (Dice, Jaccard, etc.)

### Results & Evaluation
- Enhancement results
- Segmentation results
- Training analytics
- Model comparison
- System performance

### Performance
- Real-time resource monitoring
- Historical performance data
- Operation latency analysis
- GPU/CPU/Memory metrics

### Reports
- Comprehensive report generation
- Multi-section reports (11 sections)
- Export functionality
- Report history

### Settings
- Preferences configuration
- Display settings
- Notification preferences
- System information

## Technologies Used

### Frontend Framework
- **Next.js 14**: React framework with server-side rendering
- **React 18**: UI component library
- **TypeScript**: Static typing for better development

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Custom CSS**: Global styles in `globals.css`

### UI Components
- **shadcn/ui**: High-quality React components
- **Lucide React**: Beautiful SVG icons
- **Recharts**: Composable charting library

### Development Tools
- **Node.js**: JavaScript runtime
- **npm**: Package manager

## Configuration Files

### `tsconfig.json`
TypeScript configuration with path aliases:
- `@/*` maps to root directory files

### `tailwind.config.ts`
Tailwind CSS configuration with:
- Medical color palette (navy, midnight, accents)
- Custom shadows (shadow-medical)
- Animation utilities

### `next.config.js`
Next.js configuration:
- React strict mode enabled
- Optimized for production

### `postcss.config.js`
PostCSS configuration for CSS processing.

## Customization

### Changing Colors

Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      medical: {
        navy: "#0F1B3C",      // Change primary color
        midnight: "#1A2847",  // Change secondary color
        accent: "#0EA5E9",    // Change accent color
        // ... more colors
      }
    }
  }
}
```

### Adding New Pages

1. Create folder in `app/` directory
2. Add `page.tsx` file
3. Wrap with `AppLayout`:
```typescript
import { AppLayout } from "@/components/layout/AppLayout"

export default function NewPage() {
  return (
    <AppLayout topNavProps={{ title: "Page Title" }}>
      {/* Your content */}
    </AppLayout>
  )
}
```

### Adding New Components

1. Create component in appropriate directory
2. Use TypeScript for type safety
3. Follow existing patterns
4. Add to index file for easy imports

## Mock Data

The application uses realistic mock data for:
- MRI studies and metadata
- Processing results
- Performance metrics
- Quality assessments

To replace with real API:
1. Edit files in `lib/services/`
2. Replace mock data with actual API calls
3. Update component imports

## Troubleshooting

### Issue: Cannot find module errors
**Solution**: Clear node_modules and reinstall
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
**Solution**: Use different port
```bash
npm run dev -- -p 3001
```

### Issue: Styles not applying
**Solution**: Restart dev server
```bash
# Stop the server (Ctrl+C)
npm run dev
```

### Issue: TypeScript errors
**Solution**: Ensure all dependencies are installed
```bash
npm install
npm run build
```

## Performance Tips

1. **Use Chrome DevTools** for performance analysis
   - Open DevTools: F12
   - Check Performance tab

2. **Monitor bundle size**
   - Use: `npm run build`
   - Check: `.next/static/`

3. **Enable cache** for production
   - Configured in `next.config.js`

## Browser Development Tools

### For Chrome/Edge:
1. Press **F12** to open DevTools
2. Use **Inspect** to debug components
3. Check **Network** tab for API calls
4. Use **Performance** tab for speed analysis

### Keyboard Shortcuts:
- **Ctrl+K** / **⌘+K**: Global search
- **Ctrl+Shift+P**: Open command palette
- **F5**: Refresh page
- **Ctrl+Shift+C**: Inspect element

## Useful npm Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for TypeScript errors
npm run build

# Clean install
npm ci

# Update dependencies
npm update
```

## Next Steps

1. **Explore the Dashboard**: Click around to understand the interface
2. **Check out different pages**: Each page demonstrates different features
3. **Review the code**: Check components to understand the architecture
4. **Customize**: Make changes and see them reflected instantly in dev mode
5. **Prepare for backend**: When ready to add real API, follow backend integration guide

## Backend Integration

When connecting to a Python FastAPI backend:

1. Configure API endpoint in environment variables
2. Replace mock services in `lib/services/`
3. Update components to use real data
4. Implement error handling
5. Add authentication/authorization

## Support & Documentation

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

## Medical Disclaimer

**MedVision AI is an AI-assisted medical imaging research platform. Results are for research purposes only and do not replace professional clinical diagnosis.**

---

**Happy coding! 🚀**

For questions or issues, refer to the README.md file or explore the well-documented component source code.
