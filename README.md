# Paste, Link, & Send 🚀

A modern, feature-rich pastebin clone built with Next.js 15, React 19, and a comprehensive tech stack. Share code snippets, notes, and text instantly with beautiful syntax highlighting, privacy controls, and seamless collaboration features.

**✨ [View Live Demo](https://your-domain.com/demo) | [Try It Now](https://your-domain.com)**

> Built with ❤️ by G Le as part of the G Can Build YouTube channel series: https://www.youtube.com/@GeorgeLe

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with React 19 and App Router
- **API Layer**: [tRPC](https://trpc.io) for end-to-end type-safe APIs
- **Database**: [NeonDB](https://neon.tech/) (Serverless Postgres) with [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: [Better Auth](https://www.better-auth.com/) with GitHub and Google OAuth
- **State Management**: [TanStack Query](https://tanstack.com/query) (React Query)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)
- **Syntax Highlighting**: [react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: date-fns, zod, clsx, and more

## ✨ Features

### 🎯 Core Features
- **📝 Paste Creation**: Create pastes with syntax highlighting for 20+ programming languages
- **🔗 Shareable Links**: Generate clean, shareable URLs (`domain.com/userId/pasteId`)
- **👤 User Authentication**: Sign in with GitHub or Google OAuth
- **📊 Dashboard**: Manage all your pastes in one organized place
- **🎨 Syntax Highlighting**: Beautiful code formatting with VS Code dark theme
- **📋 Copy to Clipboard**: One-click copying functionality
- **👁️ Raw Text View**: Toggle between highlighted and plain text view
- **✏️ Paste Editing**: Full CRUD operations - edit, delete, and update pastes
- **🔒 Privacy Controls**: Set pastes as public or private
- **⏰ Auto Expiration**: Set expiration times (1 hour to 30 days or never)
- **📱 Mobile Responsive**: Optimized for all device sizes
- **🎭 Demo Mode**: Interactive demo for visitors without signup

### 🎪 User Experience
- **🚀 Professional Landing Page**: Compelling marketing page with feature showcase
- **📈 Real-time Stats**: Character count, line count, and metadata display
- **🎯 Clean URLs**: SEO-friendly and easy-to-share paste links
- **💨 Fast Performance**: Built with Next.js 15 and optimized for speed
- **🔧 Developer-Friendly**: Built by developers, for developers

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ and npm
- A NeonDB account (free tier available)
- GitHub OAuth App (for authentication)
- Google OAuth App (for authentication)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/your-username/paste-link-send.git
cd paste-link-send
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
Create a `.env.local` file in the root directory:
```env
# Database
DATABASE_URL="your_neon_db_connection_string"

# Authentication
GITHUB_CLIENT_ID="your_github_oauth_client_id"
GITHUB_CLIENT_SECRET="your_github_oauth_client_secret"
GOOGLE_CLIENT_ID="your_google_oauth_client_id"
GOOGLE_CLIENT_SECRET="your_google_oauth_client_secret"
BETTER_AUTH_SECRET="your_random_secret_key"

# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

4. **Set up the database:**
```bash
npm run db:generate  # Generate migrations
npm run db:migrate   # Apply migrations
```

5. **Start the development server:**
```bash
npm run dev
```

6. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000) to see the application.

### Database Management
```bash
npm run db:generate  # Generate new migrations
npm run db:migrate   # Apply pending migrations
npm run db:studio    # Open Drizzle Studio (database GUI)
```

## 📚 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                 # Landing page
│   ├── login/page.tsx           # Authentication page
│   ├── home/page.tsx            # Paste creation page (authenticated)
│   ├── demo/page.tsx            # Interactive demo page
│   ├── dashboard/page.tsx       # User paste management
│   ├── [userId]/[pasteId]/      # Dynamic paste view routes
│   │   ├── page.tsx            # Paste view page
│   │   └── edit/page.tsx       # Paste edit page
│   └── api/                     # API routes
├── components/                   # Reusable UI components
│   ├── auth/                    # Authentication components
│   ├── paste/                   # Paste-specific components
│   └── ui/                      # shadcn/ui components
├── db/                          # Database configuration
│   └── schema.ts                # Database schema definitions
├── lib/                         # Utility functions
│   └── auth.ts                  # Authentication utilities
└── trpc/                        # tRPC setup
    ├── client/                  # Client-side tRPC
    └── server/                  # Server-side tRPC routers
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Other Platforms
This app can be deployed on any platform that supports Next.js:
- **Netlify**: Full Next.js support
- **Railway**: Easy database + app deployment
- **DigitalOcean**: App Platform with database
- **AWS**: Amplify or custom deployment

## 🔮 Future Features & Roadmap

### 🎯 Planned Enhancements
- **🔍 Search Functionality**: Search within user's paste history with filters
- **📄 Pagination Improvements**: Virtual scrolling for large paste collections
- **📊 Analytics Dashboard**: View counts, popular pastes, and usage statistics
- **🏷️ Tags & Categories**: Organize pastes with custom tags
- **👥 Collaboration**: Share pastes with specific users or teams
- **📁 Folders/Collections**: Group related pastes together
- **🎨 Custom Themes**: Light/dark mode and custom syntax highlighting themes
- **📱 Mobile App**: React Native app for mobile paste management
- **🔄 Version History**: Track paste changes over time
- **💾 Bulk Operations**: Select multiple pastes for batch actions

### 🛠️ Technical Improvements
- **⚡ Performance**: Implement code splitting and lazy loading
- **🔐 Advanced Security**: Rate limiting, spam detection, malware scanning
- **🌍 Internationalization**: Multi-language support
- **📈 Monitoring**: Error tracking and performance monitoring
- **🧪 Testing**: Comprehensive test suite with E2E testing
- **🔄 Real-time**: Live collaboration and real-time updates
- **📦 API**: Public API for third-party integrations
- **🎯 SEO**: Enhanced meta tags and structured data

### 💡 Community Features
- **👤 User Profiles**: Public profiles with paste showcases
- **⭐ Favorites**: Bookmark and organize favorite pastes
- **💬 Comments**: Discussion threads on public pastes
- **🏆 Leaderboards**: Top contributors and popular content
- **📢 Sharing**: Social media integration and embed codes

## 🎥 YouTube Series

This project is featured in the **G Can Build** YouTube series where we build it from scratch! Watch the complete walkthrough to learn:

- 🏗️ **Full-Stack Architecture**: Planning and structuring a modern web app
- 🔧 **Database Design**: Schema creation with Drizzle ORM
- 🎨 **UI Development**: Building responsive interfaces with shadcn/ui
- 🔐 **Authentication**: Implementing OAuth with Better Auth
- 📡 **API Development**: Creating type-safe APIs with tRPC
- 🚀 **Deployment**: Going from localhost to production

**📺 [Watch the Series](https://www.youtube.com/@GeorgeLe)**

## 🤝 Contributing

Contributions are welcome! Whether it's:

- 🐛 **Bug Reports**: Found an issue? Let us know!
- ✨ **Feature Requests**: Ideas for improvements
- 📖 **Documentation**: Help improve the docs
- 🔧 **Code Contributions**: Submit a PR with improvements

### Getting Started with Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 API Documentation

### tRPC Routes
- **`paste.create`**: Create a new paste
- **`paste.getById`**: Retrieve paste by ID
- **`paste.getByUserAndPasteId`**: Get paste by user and paste ID (for URL routing)
- **`paste.getUserPastes`**: Get user's paste history with pagination
- **`paste.update`**: Update existing paste (owner only)
- **`paste.delete`**: Delete paste (owner only)

### Database Schema
- **Users**: Managed by Better Auth
- **Pastes**: Core entity with content, metadata, and relationships
- **Sessions**: Authentication session management

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Next.js Team**: For the amazing React framework
- **Vercel**: For seamless deployment platform
- **shadcn/ui**: For beautiful, accessible UI components
- **Drizzle Team**: For the excellent TypeScript ORM
- **Better Auth**: For modern authentication solutions

---

**Built with ❤️ by G Le | Follow the journey on [YouTube](https://www.youtube.com/@GeorgeLe)**

---

⭐ **Star this repo if you found it helpful!** ⭐
