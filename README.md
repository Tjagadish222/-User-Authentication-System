# User Authentication System 🔐

A comprehensive, secure, and modern user authentication system built with Spring Boot, featuring JWT-based authentication, email verification, role-based access control, and a professional web interface.

## 🚀 Features

### ✅ Core Features
- **User Registration** with email verification
- **JWT-based Authentication** for stateless sessions  
- **Role-based Access Control** (USER/ADMIN roles)
- **Email Verification** system with token expiry
- **Secure Password Hashing** using BCrypt
- **Professional UI** with responsive design
- **Admin Dashboard** for user management
- **User Profile Management**

### 🛡️ Security Features
- JWT token authentication
- BCrypt password encryption
- Email verification for account activation
- CORS configuration
- Role-based endpoint protection
- Secure password validation

### 📱 Frontend Features
- Modern, responsive design
- Real-time form validation
- Loading states and user feedback
- Professional UI with glassmorphism effects
- Mobile-friendly interface
- Dynamic navigation based on auth status

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.2.1**
- **Spring Security** (JWT & BCrypt)
- **Spring Data JPA** 
- **MySQL** database
- **Spring Mail** for email verification
- **Maven** for dependency management

### Frontend
- **HTML5**
- **CSS3** (Modern styling with glassmorphism)
- **Vanilla JavaScript** (ES6+)
- **Responsive Design**

## 📂 Project Structure

```
src/
├── main/
│   ├── java/com/auth/
│   │   ├── config/              # Configuration classes
│   │   ├── controller/          # REST controllers
│   │   ├── dto/                 # Data transfer objects
│   │   ├── entity/              # JPA entities
│   │   ├── repository/          # Data repositories
│   │   ├── security/            # Security configuration
│   │   ├── service/             # Business logic
│   │   └── UserAuthenticationSystemApplication.java
│   ├── resources/
│   │   ├── static/              # Static web assets
│   │   │   ├── css/
│   │   │   └── js/
│   │   ├── templates/           # HTML templates
│   │   └── application.yml      # Application configuration
```

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- MySQL 8.0+
- Maven 3.6+
- SMTP email service (Gmail recommended)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-authentication-system
   ```

2. **Database Setup**
   ```sql
   CREATE DATABASE auth_system;
   ```

3. **Configure Application**
   
   Update `src/main/resources/application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/auth_system
       username: your_db_username
       password: your_db_password
     
     mail:
       username: your-email@gmail.com
       password: your-app-password
   ```

4. **Email Configuration**
   - Enable 2FA on your Gmail account
   - Generate an App Password
   - Update email credentials in application.yml

5. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```

6. **Access the Application**
   - Open browser: `http://localhost:8080`
   - Default admin credentials: `admin` / `admin123`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/verify-email?token=` - Email verification
- `POST /api/auth/resend-verification` - Resend verification email

### User Endpoints (Protected)
- `GET /api/user/profile` - Get user profile
- `GET /api/user/dashboard` - Get user dashboard

### Admin Endpoints (Admin Only)
- `GET /api/admin/dashboard` - Admin dashboard
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/{id}` - Delete user

### Web Pages
- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - User dashboard
- `/profile` - User profile
- `/admin` - Admin dashboard
- `/verify-email` - Email verification

## 🔧 Configuration

### Environment Variables
Set these environment variables for production:

```bash
JWT_SECRET=your-secret-key-here
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

### Database Configuration
The application automatically creates tables on startup. For production, change:
```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: validate  # Change from 'update'
```

## 👤 Default Users

The system creates a default admin user:
- **Username:** `admin`
- **Password:** `admin123`
- **Roles:** ADMIN, USER

## 🎨 UI Features

- **Modern Design:** Glassmorphism effects with gradient backgrounds
- **Responsive Layout:** Works on desktop, tablet, and mobile
- **Real-time Validation:** Instant feedback on form inputs
- **Loading States:** Professional loading indicators
- **Error Handling:** User-friendly error messages
- **Navigation:** Dynamic navigation based on authentication status

## 🛡️ Security Features

- **JWT Authentication:** Stateless token-based authentication
- **Password Security:** BCrypt hashing with salt
- **Email Verification:** Account activation via email
- **Role-based Access:** Different access levels for users and admins
- **CORS Protection:** Configured for security
- **Input Validation:** Server and client-side validation

## 📧 Email Features

- **Welcome Emails:** Sent upon registration
- **Verification Links:** Secure token-based verification
- **Email Templates:** Professional HTML email templates
- **Token Expiry:** 24-hour expiration for security

## 🚨 Development Notes

### Testing Email Locally
For development, you can use:
- Gmail with App Passwords
- MailHog for local email testing
- Mailtrap for development email testing

### Database Migrations
The application uses Hibernate DDL auto-update. For production:
1. Set `ddl-auto: validate`
2. Use Flyway or Liquibase for migrations

### JWT Token Expiry
- Default: 24 hours
- Configurable via `app.jwt.expiration`

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the configuration guide

---

**Built with ❤️ using Spring Boot and modern web technologies**