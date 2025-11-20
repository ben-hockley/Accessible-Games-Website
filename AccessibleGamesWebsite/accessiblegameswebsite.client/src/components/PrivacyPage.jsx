import { FaShieldAlt } from "react-icons/fa";
import { StaticCard as Card } from "../components/ui/StaticCard";


export default function PrivacyPolicyPage() {
  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <FaShieldAlt className="w-8 h-8 text-blue-600" aria-hidden="true" />
          <h1>Privacy Policy</h1>
        </div>
      </div>

      <Card className="p-8 prose prose-gray dark:prose-invert max-w-none">

        <h2>Our Commitment to You</h2>
        <p>
          We are committed to making this platform accessible to everyone and
          protecting your privacy. This policy explains what personal data we
          collect, why we collect it, and how we keep it safe.
        </p>

        <h2>1. Our Commitment to Accessibility</h2>
        <p>
          This policy and our entire website aim to meet WCAG AA accessibility standards.
        </p>

        <h2>2. What Information We Collect</h2>
        <p>We only collect the information necessary to operate this platform.</p>

        <h3>Information You Give Us</h3>
        <ul>
          <li>Account data (username, email, encrypted password)</li>
          <li>Profile data (picture, banner, description)</li>
          <li>User content (reviews, ratings, favourites)</li>
          <li>Accessibility preferences</li>
        </ul>

        <h3>Information Collected Automatically</h3>
        <p><strong>Cookies:</strong> Only essential cookies. No ads or tracking.</p>

        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>To provide and personalise the service</li>
          <li>To keep the platform safe</li>
          <li>To analyse anonymised usage</li>
        </ul>

        <h2>4. How We Protect Your Information</h2>
        <p>Your password is AES-256 hashed and salted.</p>

        <h2>5. Data Retention</h2>
        <p>Data is deleted 30 days after account removal unless legally required.</p>

        <h2>6. Your Rights</h2>
        <ul>
          <li>Access</li>
          <li>Rectification</li>
          <li>Deletion</li>
          <li>Objection</li>
        </ul>

        <h2>7. Contact Us</h2>
        <ul>
          <li>Email: privacy@accessiplay.com</li>
          <li>Contact form: inside your account settings</li>
        </ul>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-muted-foreground">
            Last updated: 27 October 2025
          </p>
        </div>

      </Card>
    </main>
  );
}
