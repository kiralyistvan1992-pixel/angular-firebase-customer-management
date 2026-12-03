# CustomerHub – Customer Management System

CustomerHub is a modern, responsive customer management application
built with Angular 21 and Firebase.

Developed as a personal practice and portfolio project to demonstrate
frontend development, authentication, database integration,
responsive design, and maintainable application architecture.

## Features

- Dashboard with real-time customer statistics
- Customer creation, editing, and deletion
- Regular and VIP customer management
- Customer search, filtering, sorting, and pagination
- Firebase email/password authentication
- Protected application routes
- Reactive forms with input validation
- Responsive sidebar navigation
- Custom notifications and confirmation dialogs
- Loading indicators and empty states
- 50 fictional sample customers
- Sample data loading without deleting existing records

## Technologies

| Technology              | Purpose                  |
| ----------------------- | ------------------------ |
| Angular 21              | Frontend framework       |
| AngularFire 21          | Firebase integration     |
| TypeScript              | Application logic        |
| HTML5 & CSS3            | Structure and styling    |
| RxJS                    | Reactive programming     |
| Bootstrap Icons         | UI icons                 |
| Firebase Authentication | Authentication           |
| Cloud Firestore         | Database                 |
| Firebase Hosting        | Deployment configuration |
| Jasmine & Karma         | Automated testing        |
| Git & GitHub            | Version control          |

## Project Structure

```text
src/
├── app/
│   ├── components/
│   │   ├── confirm-dialog/
│   │   ├── footer/
│   │   ├── header/
│   │   ├── home/
│   │   ├── login/
│   │   └── notification/
│   ├── customer-form/
│   ├── customer-list/
│   ├── guards/
│   ├── models/
│   └── services/
├── styles/
├── index.html
├── main.ts
└── styles.css
```

The application uses standalone feature components, lazy-loaded
routes, reusable services, and a shared CSS architecture.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/kiralyistvan1992-pixel/angular-firebase-customer-management.git
cd angular-firebase-customer-management
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure Firebase

Create your own project at https://console.firebase.google.com/.

- Register a Firebase web application.
- Enable Email/Password authentication.
- Create a Cloud Firestore database.
- Create an authorized user account.
- Configure appropriate Firestore security rules.
- Replace the Firebase configuration in `src/app/app.module.ts`.

Do not use unrestricted Firestore security rules.

### 4. Start the application

```bash
npm start
```

Open http://localhost:4200 in your browser.

After signing in, use the **Load Test Data** button on the dashboard
to populate the database with 50 fictional customers.

## Database

Cloud Firestore uses two collections:

- `customers` – regular customers
- `vipCustomers` – VIP customers

Each customer document contains a first name, last name, email,
gender, and newsletter subscription status.

Changes to VIP status are handled using atomic Firestore batch operations.

## Performance Optimization

- Modern Angular build system
- Lazy-loaded feature components
- Shared CSS variables and reusable styles
- Reduced CSS duplication
- Removal of unused Bootstrap CSS and JavaScript
- Removal of the unused Angular animations module

| Metric                  | Before    | After     |
| ----------------------- | --------- | --------- |
| Initial bundle          | 1.43 MB   | 1.03 MB   |
| Estimated transfer size | 313.87 kB | 253.78 kB |

The initial bundle size was reduced by approximately 28%
during the UI optimization process.

## Production Build

```bash
npx ng build
```

Output directory: `dist/angular-firebase/`

The production build completes successfully under the configured
bundle size budgets.

## Testing

Run the automated test suite:

```bash
npm test -- --watch=false
```

| Metric       | Result |
| ------------ | ------ |
| Total tests  | 16     |
| Passed       | 16     |
| Failed       | 0      |
| Success rate | 100%   |

Latest test run: December 3, 2026.

Firebase dependencies are mocked or initialized using isolated
test applications.

The main application features have also been manually tested,
including authentication, CRUD operations, validation, search,
filtering, pagination, and responsive layouts.

Known limitations:

- Firebase may emit warnings during test environment cleanup.
- Full functional and end-to-end test coverage is not yet implemented.

## Security and Maintenance

The application uses Firebase Authentication, protected routes,
input validation, and restricted Firestore access in the development project.

Dependency audit results:

| Severity | Count |
| -------- | ----- |
| Moderate | 10    |
| High     | 6     |
| Critical | 0     |
| Total    | 16    |

The production dependency audit reports 5 high-severity vulnerabilities.

Forced dependency updates were avoided to maintain compatibility.
Remaining vulnerabilities require compatible upstream updates.

This project is intended for educational and portfolio purposes.
Additional security review is required before production use
with sensitive customer data.

## Future Improvements

- Extended automated test coverage
- End-to-end testing
- Dependency security updates
- Firebase test cleanup improvements
- Customer data export
- Role-based access control

## Author

**Király István**

Junior Frontend Developer

[GitHub Profile](https://github.com/kiralyistvan1992-pixel)

---

Built with Angular and Firebase.
