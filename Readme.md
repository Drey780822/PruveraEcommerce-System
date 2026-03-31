# 🛍️ Pruvéra – Mini E-Commerce System (Perfumes & Skincare)

A mobile-friendly mini e-commerce system designed to automate order management, product browsing, and customer interactions for **Pruvéra Perfumes & Skincare**.

Built to reduce dependency on manual WhatsApp orders, streamline payments, and provide 24/7 product access.

---

## 🚀 Project Overview

**Pruvéra** was facing operational inefficiencies due to manual order tracking and customer communication. This system enables:

- Customers to browse products and place orders anytime
- Admin (business owner) to manage products, orders, and notifications efficiently
- Automated notifications and order tracking for both admin and customers
- Membership/recruitment tracking for business growth

---

## 👥 Users & Roles

### 🎯 Customer (Buyer)

- Browse products without login
- Search, filter, and sort products by price, popularity, or newest
- Add products to cart and place orders
- Receive email confirmations and track order status

### 👑 Admin (Business Owner)

- Secure login with Two-Factor Authentication (2FA)
- Manage products and categories (Add/Edit/Delete)
- View and update order statuses (Pending, Processing, Shipped, Delivered, Cancelled)
- Access sales summary and best-seller analytics
- Receive real-time order notifications

### 📈 Membership/Recruitment

- Register new members/recruits/partners
- Track recruitment relationships and performance

---

## ✨ Key Features

### Customer Side

- Guest browsing of products
- Product details (price, size, scent/ingredients, images)
- Add to cart and place orders
- Order tracking via reference number

### Admin Side

- CRUD operations for products and categories
- Order management dashboard
- Real-time notifications on new orders
- Sales analytics and reporting
- Secure authentication with 2FA

### Business Growth

- Membership and recruitment tracking
- Admin dashboard for managing new recruits

---

## 🛠️ Technology Stack

| Layer    | Technology                                     |
| -------- | ---------------------------------------------- |
| Frontend | React (mobile-first, responsive)               |
| Backend  | Node.js                                        |
| Database | PostgreSQL                                     |
| Email    | SMTP Integration                               |
| Hosting  | Shared hosting / Cloud hosting with SSL        |
| Security | HTTPS, Input Validation, Password Hashing, 2FA |

---

## 🏗️ System Architecture

The system follows a **three-tier architecture**:

1. **Presentation Layer (UI):** Mobile-friendly web interface for customers and admin
2. **Application Layer:** Business logic including product/order management, authentication, notifications
3. **Data Layer:** Database storage for Products, Orders, Customers, Admin users, and Members

---

## 🗄️ Database Entities (Simplified)

- **Products:** id, name, category, price, stock, description, images
- **Orders:** id, order_number, customer_id, total, status, date
- **Customers:** id, name, email, phone, address
- **AdminUsers:** id, name, credentials, 2FA fields
- **Members:** id, name, contact, recruiter_id

---

## ⚙️ Installation & Setup

1. Clone the repository:

```bash id="pruvera1"
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

2. Move the project to your server directory:

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

<!-- ## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS -->

3. Create database in MySQL/PostgreSQL

4. Import provided SQL file

5. Configure database credentials in the backend

6. Run the application:

- Start server
- Open browser: `http://localhost/YOUR_PROJECT_FOLDER`

7. Optional: Configure email SMTP for notifications

---

## 💡 Future Improvements

- Payment gateway integration (PayFast, Stripe, or PayPal)
- Push notifications for customers
- Mobile app version
- Loyalty program & discount coupons
- Enhanced analytics (sales trends, revenue forecasts)

---

## 🧪 Testing

- Unit testing for functions/modules
- Integration testing for end-to-end order flow
- UAT with business owner
- Security testing (2FA, input validation, role-based access)
- Mobile responsiveness testing

---

## 👨‍💻 Author

**Thabang Dikotope**
Software Engineer Intern | Computer Science Student

---

## 📌 Note

This project demonstrates **real-world e-commerce functionality** with role-based access, automated order management, and scalable design. It combines frontend, backend, and database integration to create a professional mini e-commerce platform.
