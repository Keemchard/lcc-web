# Livingwater Community Church — Web Platform Features

Based on a comprehensive scan of the application, here is the complete, exhaustive list of features built into this platform:

## 1. Public-Facing Website
* **Dynamic Home Page:** Features an auto-playing hero carousel and a service schedule section, both entirely manageable from the admin dashboard.
* **"Who We Are" Page:** Includes church history, mission/vision, core values, a grid of 10 ministries, and a visual, interactive Organizational Chart.
* **Service Times Directory:** A dedicated page displaying all weekly engagements (e.g., Sunday Service, Dawn Watch) with dynamic Call-To-Action buttons (e.g., "Join Online" for virtual meetings).
* **Contact & Location Integration:** Displays quick links, social media channels, and an embedded interactive map centered on the church.
* **SEO Optimization:** Fully implemented metadata, Open Graph tags, JSON-LD structured data (schema.org for Churches), and auto-generated sitemap/robots.txt.

## 2. Authentication & Security
* **Firebase Authentication:** Secure email/password login and Google single sign-on (SSO).
* **Registration System:** Signup forms with strict password requirements.
* **Role-Based Access Control (RBAC):** Three distinct tiers:
  * `pending`: Newly registered users who are blocked from the admin area until approved.
  * `admin`: Standard staff access to manage content, finances, and property.
  * `supreme_admin`: Highest level access, uniquely permitted to approve/reject new users.
* **Enterprise-Grade Session Management:** Uses HTTP-only cookies, strict SameSite policies, and server-side Firebase Admin verification on every API route and page load.
* **Inactivity Protection:** Client-side daemon (`SessionGuard`) that automatically logs users out after 30 minutes of inactivity and silently refreshes tokens while active.

## 3. Content Management System (CMS)
* **Carousel Slides Manager:** Upload images, write titles/details, and set display times.
* **Service Times Manager:** Define schedules, locations, speakers, and external meeting links.
* **Visual Reordering:** Both carousels and service times feature drag-and-drop interfaces to instantly update the display order on the public site.
* **Automated Image Optimization:** Drag-and-drop image uploads are intercepted client-side, resized (max 1920x1080), converted to WebP, compressed to 80% quality, and uploaded to a Vercel Blob CDN.

## 4. Advanced Finance Portal
* **Dual-Ledger Accounting:** Separate tracking for the "General Fund" (Tithes & Offerings, Receipts/Disbursements) and the "Building Fund".
* **Interactive Analytics Dashboard:** 
  * Year-to-date summary cards.
  * Grouped bar charts and toggleable donut pie charts for Income vs. Expenses.
  * Horizontal bar charts breaking down "Where the money goes" by category.
* **Automated Monthly Reporting:** Dynamic forms to log daily income entries and categorized disbursements. Categories are deeply customized to the church (e.g., *Pastors' Allowance, Ministry - Mission and Evangelism, Lord's Table Wine/Bread, TWD, Meralco*).
* **Annual Budget Planning:** Create yearly budgets divided into 9 default sections (e.g., *Fellowship Coordinator, Training Director, Property Custodian*).
* **Budget vs. Actuals Analysis:** Automatically maps monthly expense reports against the annual budget, calculating variance (under/over budget) and explicitly flagging "Unbudgeted" spending.
* **Physical Report Generation:** One-click generation of printable PDFs that exactly match the church's physical reporting format, complete with auto-calculated subtotals, grand totals, and signature lines for the Treasurer and Auditor.

## 5. Property & Asset Management
* **Complete Inventory Tracking:** Logs items by name, category (Furniture, Electronics, Musical Instruments, etc.), condition (Good, Fair, Needs Repair, Condemned), location, acquisition type (Purchased/Donated), and monetary value.
* **Maintenance History:** Every asset has a built-in log to track repair dates, descriptions, repair costs, and personnel involved.
* **Borrowing & Return System:** A dedicated log to track when an asset leaves the premises, who borrowed it, the purpose, and a one-click "Mark Returned" status updater.
* **Asset Dashboards & Export:** Visual breakdowns of asset conditions and categories, along with a printable master inventory list featuring signature lines for the Property Custodian Head and Auditor.

## 6. Audit & Administration
* **Comprehensive Change History:** A chronological audit trail that tracks every single `create`, `update`, and `delete` action across the entire platform. 
* **Diff Viewer:** For update actions, the history log provides a granular "before and after" code-diff view, logging exactly which fields were altered, when, and by which user email.
* **User Management Console:** A dedicated interface for the Supreme Admin to review pending account requests and actively manage current staff roles.
