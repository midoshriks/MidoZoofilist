# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Start Development Server:**
```bash
npm run dev
# Starts server with nodemon on port 9000, watches .js and .ejs files
```

**Start Production Server:**
```bash
npm run prod
# NODE_ENV=production node server.js
```

**Start Staging Server:**
```bash
npm run staging  
# NODE_ENV=staging node server.js
```

**Database Operations:**
```bash
# Run migrations
npx sequelize-cli db:migrate

# Seed database
npx sequelize-cli db:seed:all

# Create new migration
npx sequelize-cli migration:generate --name migration-name

# Create new seeder
npx sequelize-cli seed:generate --name seeder-name
```

## Architecture Overview

### Technology Stack
- **Backend:** Node.js + Express.js
- **Database:** MySQL with Sequelize ORM
- **Template Engine:** EJS
- **Session Storage:** MySQL session store
- **File Storage:** ImageKit for image uploads
- **Authentication:** JWT + Express sessions
- **Internationalization:** i18next with file system backend

### Directory Structure
```
src/
├── app.js                 # Main Express application setup
├── config/               # Database and configuration files
├── controllers/          # Request handlers, organized by domain
│   └── admin/           # Admin panel controllers
├── database/            # Sequelize migrations and seeders
├── helpers/             # Utility functions and middleware
├── lib/                 # External integrations (ImageKit storage)
├── middlewares/         # Express middleware functions
├── models/              # Sequelize models with associations
├── routes/              # Route definitions, organized by domain
├── schema/              # Joi validation schemas
├── services/            # Business logic layer
├── utils/               # Core utilities (logging, security, etc.)
└── views/               # EJS templates with layout system
```

### Key Components

**Configuration System:**
- Uses `config` package with TOML files for environment-specific settings
- Environment files: `development.toml`, `staging.toml`, `production.toml`
- Database connection via Sequelize with connection pooling

**Model Architecture:**
- Sequelize ORM with automatic model loading in `src/models/index.js`
- Soft delete capabilities on many models
- Multilingual support through translation tables (e.g., `breed_translation`, `pet_type_translation`)

**Admin Dashboard:**
- EJS-based admin interface with AdminLTE theme
- Session-based authentication with flash messages
- RBAC system with `dash_role` and `dash_user` models

**Pet Management System:**
- Complex pet profile system with sections, questions, and options
- Pet information with breeds, vaccines, and gallery management
- Insurance and service management capabilities

**Security & Middleware:**
- Helmet for security headers with CSP
- CORS enabled
- Session management with MySQL store
- Input validation using Joi schemas

### Development Workflow

**Database Changes:**
1. Create migration: `npx sequelize-cli migration:generate --name your-change`
2. Run migration: `npx sequelize-cli db:migrate`
3. For development data, create seeders when needed

**Adding New Features:**
1. Create model if needed (with associations in the model file)
2. Add validation schema in `src/schema/`
3. Implement service logic in `src/services/`
4. Create controller in `src/controllers/`
5. Define routes in `src/routes/`
6. Add views in `src/views/` if needed

**File Uploads:**
- Uses ImageKit for file storage
- Configuration in `src/lib/storage/`
- Different folder structures per environment

**Logging:**
- Winston logger with daily rotation
- Console logging in development
- File logging in production

### Important Notes

- The application supports multiple languages (AR/EN) via i18next
- Session timeout is configurable via SESSION_CONFIG
- Database pool settings optimized for concurrent connections
- SSL certificates in `certs/` for HTTPS in production
- Development includes status monitoring at `/status`