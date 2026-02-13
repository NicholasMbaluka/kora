# Kora Noir Admin Dashboard Structure

This structure supports all luxury dashboard features, modular and scalable.

admin/
├── overview/           # Dashboard overview, analytics, revenue, traffic
├── products/           # Product CRUD, images, exclusivity, inventory
├── collections/        # Collection management, scheduling, featured
├── orders/             # Order management, shipping, payment, VIP
├── customers/          # Customer profiles, VIP, LTV, stylist
├── cms/                # Content management: hero, banners, blog, lookbook
├── analytics/          # Reports, exports, abandoned cart, performance
├── marketing/          # Email/SMS campaigns, codes, invites, affiliates
├── inventory/          # Stock, suppliers, warehouse, serials
├── roles/              # User roles, permissions, activity logs
├── security/           # 2FA, logs, fraud, backup, GDPR
├── settings/           # Payment, shipping, tax, theme, SEO, social
├── assets/             # Admin images, icons, fonts
├── styles/             # Dashboard CSS/SCSS
├── scripts/            # Dashboard JS, charts, interactivity

## Each Section Contains
- overview/: index.html, analytics.js, revenue.json
- products/: list.html, edit.html, images/, sku.json
- collections/: list.html, schedule.json
- orders/: list.html, detail.html, invoice.html
- customers/: profile.html, vip.json
- cms/: hero.html, banners.html, blog.html, lookbook.html, press.html, about.html
- analytics/: reports.html, export.js
- marketing/: email.html, sms.html, codes.json, invites.html, affiliates.html
- inventory/: stock.html, suppliers.json, warehouse.html, serials.json
- roles/: permissions.html, logs.json
- security/: 2fa.html, logs.html, fraud.html, backup.html, gdpr.html
- settings/: payment.html, shipping.html, tax.html, theme.html, seo.html, social.html
- assets/: [images, icons, fonts]
- styles/: dashboard.css, [section].css
- scripts/: dashboard.js, charts.js, interactivity.js

---
This structure is ready for luxury admin development. Let me know which module you want to scaffold first, or if you want a full React/Next.js dashboard mapped to this plan.