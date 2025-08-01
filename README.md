# 🚗 Car Doctor Pro

A modern, full-stack car service management platform built with Next.js, featuring user authentication, service booking, admin dashboard, and comprehensive car maintenance services.

## ✨ Features

### 🏠 User Features
- **Service Booking**: Browse and book car maintenance services
- **User Authentication**: Secure login/register with NextAuth.js
- **Booking Management**: View and manage your service bookings
- **Service Details**: Detailed information about each service
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Notifications**: Toast notifications for user feedback

### 🔧 Admin Features
- **Admin Dashboard**: Comprehensive overview with statistics
- **Service Management**: Add, edit, and manage services
- **Request Management**: Handle and approve service requests
- **User Management**: View and manage user accounts
- **Analytics**: Track service statistics and user activity

### 🎨 Design Features
- **Modern UI**: Clean, professional design with DaisyUI
- **Responsive Layout**: Works seamlessly on all devices
- **Interactive Components**: Smooth animations and transitions
- **Professional Branding**: Car Doctor Pro branding throughout

## 🛠️ Technologies Used

### Frontend
- **Next.js 15.4.4** - React framework with App Router
- **React 19.1.0** - UI library
- **Tailwind CSS 4.1.11** - Utility-first CSS framework
- **DaisyUI 5.0.47** - Component library for Tailwind CSS
- **React Icons 5.5.0** - Icon library
- **React Hot Toast 2.5.2** - Toast notifications
- **SweetAlert2 11.22.2** - Beautiful alert dialogs

### Backend & Database
- **NextAuth.js 4.24.11** - Authentication solution
- **MongoDB 6.18.0** - NoSQL database
- **bcrypt 6.0.0** - Password hashing

### Development Tools
- **ESLint 9** - Code linting
- **Turbopack** - Fast bundler for development

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB database
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/tazminur12/car-doctor-pro.git
   cd car-doctor-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   MONGODB_URI=your_mongodb_connection_string
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret
   
   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Usage

### For Users
1. **Register/Login**: Create an account or sign in
2. **Browse Services**: View available car maintenance services
3. **Book Services**: Select and book your preferred services
4. **Manage Bookings**: View and track your service requests

### For Admins
1. **Access Admin Panel**: Navigate to `/admin`
2. **Manage Services**: Add, edit, or remove services
3. **Handle Requests**: Approve or reject service requests
4. **User Management**: Monitor and manage user accounts

## 📁 Project Structure

```
car-doctor-pro/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/             # Admin dashboard pages
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── checkout/          # Payment and checkout
│   │   ├── my-bookings/       # User booking management
│   │   ├── services/          # Service pages
│   │   └── components/        # Shared components
│   ├── components/            # Global components
│   ├── lib/                   # Utility libraries
│   ├── Providers/             # React providers
│   └── utils/                 # Utility functions
├── public/                    # Static assets
│   └── assets/               # Images, icons, etc.
└── package.json
```

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌟 Key Features

### Service Management
- Comprehensive car maintenance services
- Detailed service descriptions and pricing
- Easy booking system

### User Experience
- Intuitive navigation
- Mobile-responsive design
- Real-time feedback and notifications

### Admin Capabilities
- Full dashboard with analytics
- Service and user management
- Request approval workflow

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS and DaisyUI
- Authentication powered by NextAuth.js
- Database managed with MongoDB

## 📞 Support

For support, email support@cardoctorpro.com or create an issue in this repository.

---

**Car Doctor Pro** - Professional car maintenance at your fingertips! 🚗✨
