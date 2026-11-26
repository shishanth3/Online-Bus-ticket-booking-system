BusWay — Online Bus Ticket Booking System

BusWay is a full-stack online bus ticket reservation web application designed to automate bus route searching, real-time seat selection, passenger management, simulated payment processing, and administrative fleet/schedule control.

Key Features
Passenger Portal
  - User Authentication: Secure account registration and login using JWT authentication and bcrypt password hashing.
  - Bus Search & Filtering: Search buses by source city, destination city, and journey date; filter by bus type (AC / Non-AC) and seat category (Seater / Sleeper), and sort by lowest fare or earliest departure.
  - Interactive Seat Selection: Visual seat map showing available, selected, and already-booked seats while preventing double-booking.
  - Booking & E-Ticket Generation: Collects passenger details, boarding/dropping points, processes simulated payments (UPI, Card, NetBanking), generates a unique booking ID, and provides a printable e-ticket.
  - Booking Management: View booking history and cancel eligible upcoming bookings (automatically releasing booked seats).

Administrator / Operator Dashboard
  - View system-wide metrics (total buses, active routes, total bookings, and revenue).
  - Manage users, bus operators, buses, routes, schedules, and passenger bookings.

Technology Stack
  - Frontend: React.js (Vite), React Router DOM, Tailwind CSS
  - Backend: Node.js, Express.js, Sequelize ORM
  - Database: MySQL (InnoDB, utf8mb4)
  - Authentication: JSON Web Tokens (jsonwebtoken) & bcrypt
