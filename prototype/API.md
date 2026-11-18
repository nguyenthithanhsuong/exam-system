Service	URL / Address	Purpose
Frontend (Next.js)	http://localhost:3000	Main website — Khảo thí, Giám thị, Sinh viên
Backend (NestJS)	http://localhost:4000/api	Backend server root
REST API	http://localhost:4000/api/prototype	Base URL for all examination endpoints
API Health Check	http://localhost:4000/api/prototype/health	Check API and PostgreSQL connection
Swagger UI	http://localhost:4000/api/docs	API documentation, only if Swagger has been configured
PostgreSQL	localhost:5432	Direct database connection, not HTTP
pgAdmin 4	http://localhost:5050	Database tables, SQL editor and ER diagrams
Prisma Studio	http://localhost:5555	Database records viewer, when running