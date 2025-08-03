# Smart Access Log Viewer

A modern, responsive web application designed for cloud engineering interns and IT administrators to monitor login activity and access attempts in real-time.

![Smart Access Log Viewer](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🔐 Authentication
- Secure login system with hardcoded demo credentials
- Session management and route protection
- Access denied handling with user feedback

### 📊 Access Logs Monitoring
- Real-time access log viewing
- Interactive table with sorting and filtering
- Status-based filtering (Success/Failed attempts)
- Expandable detailed view with IP addresses and user agents
- Color-coded status indicators

### 🌘 Dark Mode Support
- System preference detection
- Manual theme switching
- Smooth transitions between themes
- Persistent theme selection

### 📱 Responsive Design
- Mobile-first approach
- Adaptive layouts for desktop, tablet, and mobile
- Touch-friendly interactions
- Optimized for all screen sizes

### 🧪 System Monitoring
- Health check API endpoint (`/api/health`)
- Real-time system status monitoring
- Auto-refresh capabilities
- Visual status indicators

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Theme**: next-themes
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/your-username/smart-access-log-viewer.git
   cd smart-access-log-viewer
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Demo Credentials

For testing purposes, use these hardcoded credentials:

- **Username**: `admin`
- **Password**: `admin123`

## 📁 Project Structure

\`\`\`
smart-access-log-viewer/
├── app/
│   ├── api/
│   │   └── health/
│   │       └── route.ts          # Health check endpoint
│   ├── logs/
│   │   └── page.tsx              # Detailed logs page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main dashboard
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── access-logs-table.tsx     # Logs table component
│   ├── footer.tsx                # Footer component
│   ├── header.tsx                # Header component
│   ├── login-form.tsx            # Login form component
│   ├── system-status.tsx         # System status component
│   ├── theme-provider.tsx        # Theme provider
│   └── theme-toggle.tsx          # Dark mode toggle
├── lib/
│   └── utils.ts                  # Utility functions
└── public/                       # Static assets
\`\`\`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
# Add any environment variables here
NEXT_PUBLIC_APP_NAME="Smart Access Log Viewer"
\`\`\`

### Customization

#### Adding New Log Entries
Edit the `mockLogs` array in `components/access-logs-table.tsx`:

\`\`\`typescript
const mockLogs: LogEntry[] = [
  {
    id: 1,
    username: "your-username",
    status: "success",
    timestamp: "3 Aug 2025, 10:30 AM",
    ip: "192.168.1.100",
    userAgent: "Chrome/91.0",
  },
  // Add more entries...
]
\`\`\`

#### Modifying Authentication
Update credentials in `app/page.tsx`:

\`\`\`typescript
const handleLogin = (username: string, password: string) => {
  if (username === "your-username" && password === "your-password") {
    // Handle successful login
  }
}
\`\`\`

## 🌐 API Endpoints

### Health Check
- **Endpoint**: `GET /api/health`
- **Response**: 
  \`\`\`json
  {
    "status": "OK",
    "timestamp": "2025-08-03T10:30:00.000Z",
    "uptime": 12345,
    "version": "1.0.0",
    "services": {
      "database": "connected",
      "authentication": "active",
      "logging": "operational"
    }
  }
  \`\`\`

## 🎨 Design System

### Colors
- **Primary**: Blue (#2563eb)
- **Success**: Green (#16a34a)
- **Error**: Red (#dc2626)
- **Background**: Gray-50 (light) / Gray-900 (dark)

### Typography
- **Font Family**: Inter
- **Headings**: Font weights 600-700
- **Body**: Font weight 400-500

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Zeex AI Cloud Interns** - *Initial work*

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ by Zeex AI Cloud Interns**
