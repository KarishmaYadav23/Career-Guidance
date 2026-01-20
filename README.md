# Career Guidance Web Application

A web-based Career Guidance System designed to help students choose suitable career paths and colleges based on their interests, location preferences, eligibility, and aptitude test results.

---

##  Project Overview

The Career Guidance Web Application provides a centralized platform where students can explore career options, filter colleges, and take aptitude tests. Administrators can manage colleges, students, and aptitude test questions securely.

---

## Objectives

- Help students choose the right career path
- Provide filtered college recommendations
- Conduct aptitude tests for students
- Enable admin to manage colleges and students
- Maintain secure role-based access

---

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend / Database**
- Firebase Authentication
- Firebase Firestore

**Tools**
- VS Code
- GitHub
- Firebase Console

---

## User Roles

### Student
- Sign up and login
- Select career (Engineering / Management)
- Select location (India / Abroad)
- View filtered colleges
- Take aptitude test
- View test result

### Admin
- Secure admin login
- Add, view, and delete colleges
- View registered students
- Manage aptitude test questions
- Monitor student test results

---

## Application Modules

- Authentication Module
- Student Dashboard
- Admin Dashboard
- College Management Module
- Aptitude Test Module
- Logging Module

---

## 🗂️ Database Structure (Firestore)

**Collections Used**
- `users`
- `colleges`
- `aptitudeResults`
- `aptitudeQuestions`
- `logs`

Each collection stores structured and role-based data.

---

## Security Features

- Firebase Authentication for login/signup
- Role-based access control
- Firestore security rules
- Admin-only restricted actions
- Activity logging for auditing

---

## Testing

The application was tested for:
- User authentication
- Role-based redirection
- College CRUD operations
- Aptitude test submission
- Firestore data integrity

All test cases executed successfully.

---

## How to Run the Project

1. Clone the repository
2. Open project folder in VS Code
3. Configure Firebase project
4. Update `firebase-config.js` with your credentials
5. Run using **Live Server**
6. Open browser and test the application

---

## Future Enhancements

- Edit college details
- Advanced college filters
- AI-based career recommendations
- Email notifications
- Mobile application version

---

## Conclusion

The Career Guidance Web Application provides a complete and secure solution for students to explore career options and colleges. It demonstrates the effective use of Firebase for authentication, database management, and role-based access control.

---

## References

- Firebase Documentation  
- MDN Web Docs  
- W3Schools  

---

##  Developed By

**Name:** *Karishma Yadav*  
**Course:** BCA  
**Semester:** Final Semester  

