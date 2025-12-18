# Ram Sales Consultant Website

This is the professional website for Ram Sales Consultant, showcasing services, expertise, and portfolio in various industries including IT, renewable energy, and polymers.

## Website Features

- **Homepage**: Professional introduction and overview
- **Services**: Comprehensive service offerings
- **About**: Detailed background and expertise
- **Timeline**: Professional journey and milestones
- **Projects**: Portfolio of completed projects
- **Industries**: Focus areas including IT, renewable energy, and polymers
- **Associates**: Professional network and partnerships
- **Testimonials**: Client reviews and feedback
- **Rainmaker**: Special project showcase

## Payment Gateway Integration

The website includes Razorpay payment gateway integration for handling transactions securely.

## File Structure

```
├── index.html              # Homepage
├── about.html             # About page
├── services.html          # Services page
├── timeline.html          # Professional timeline
├── projects.html          # Portfolio projects
├── industries.html        # Industry focus
├── associates.html        # Professional associates
├── testimonials.html      # Client testimonials
├── rainmaker.html         # Special projects
├── terms-conditions.html  # Terms of service
├── privacy-policy.html    # Privacy policy
├── refund-policy.html     # Refund policy
├── style.css             # Main stylesheet
├── script.js             # JavaScript functionality
├── razorpay-payment.js    # Payment gateway integration
├── images/               # Image assets
├── Payment-Gateway-Guide.md # Payment integration guide
└── Payment-Gateway-Tutorial.md # Implementation tutorial
```

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Razorpay Payment Gateway

## Setup Instructions

1. Clone the repository
2. Open index.html in a web browser
3. For development, use a local server like XAMPP or Live Server extension

## Payment Gateway Setup

The website uses Razorpay for payment processing. Configure your Razorpay credentials in the `razorpay-payment.js` file.

## License

This project is proprietary software owned by Ram Sales Consultant.

## Netlify CMS (GitHub backend) + HostingRaja deployment 🔧

This repo includes an `admin/` folder configured to use the **GitHub backend** for Netlify CMS so you can edit blog posts directly in the repository.

Steps to enable editing and automatic deploy to HostingRaja:

1. Create a GitHub OAuth App
   - Go to Settings → Developer settings → OAuth Apps → New OAuth App
   - Set **Application name** (e.g., "Ram Sales CMS")
   - **Homepage URL:** https://<your-site-domain>/
   - **Authorization callback URL:** https://<your-site-domain>/admin/
   - Note the **Client ID** and **Client Secret** (you will need the Client ID in the CMS config if requested; the Secret must remain private).

2. Update `admin/config.yml` (already set to use GitHub backend). If your OAuth setup requires a `client_id`, add it under `backend`.

3. Add required repository secrets in GitHub (Settings → Secrets & variables → Actions):
   - `FTP_HOST` - your HostingRaja FTP hostname
   - `FTP_USERNAME` - FTP username
   - `FTP_PASSWORD` - FTP password
   - `FTP_PORT` - optional (default 21)
   - `FTP_SERVER_DIR` - remote directory to upload site files (e.g., `/public_html/`)

4. The repository contains a GitHub Actions workflow at `.github/workflows/deploy-hostingraja.yml` that runs on pushes to `main` and will deploy site files to HostingRaja using FTP.

5. Workflow behavior
   - When the CMS updates content it will commit to the repo. When commits arrive on `main`, GitHub Actions deploys the site over FTP.

Notes & Alternatives:
- If you'd rather host on Netlify, you can use Netlify Identity + Git Gateway for a simpler editor setup and automatic builds.
- If your GitHub OAuth needs a proxy or special configuration, follow Netlify CMS's official docs (https://www.netlifycms.org/docs/github-backend/).

---

## Contact

For inquiries and business opportunities, please visit the website's contact information.