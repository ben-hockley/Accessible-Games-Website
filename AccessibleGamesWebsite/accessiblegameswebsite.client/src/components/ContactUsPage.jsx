import { FaEnvelope, FaPhone } from "react-icons/fa";
import { PageCard, PageCardSection, PageCardTitle, PageCardText, PageCardList } from "./ui/PageCard";

export default function ContactUsPage() {

  return (
    <main className="w-full flex justify-center px-4 pt-20 pb-10">
      <div className="w-full max-w-4xl">

        <div className="flex items-center gap-3 mb-8">
          <FaEnvelope className="w-8 h-8 text-blue-500" />
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Contact Us
          </h1>
        </div>

        <PageCard>

          <PageCardSection>
            <PageCardTitle>Get in touch</PageCardTitle>
            <PageCardText>
              We’re here to help. If you have questions, feedback, or need assistance with accessibility features,
              please reach out and we’ll respond as soon as we can.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Contact Options</PageCardTitle>
            <PageCardList>
              <li><strong>Email:</strong> support@accessiplay.com</li>
              <li><strong>Phone:</strong> <FaPhone className="inline-block ml-1 mr-1" /> +1 (555) 123-4567 (Mon–Fri, 9am–5pm)</li>
              <li><strong>In-app contact form:</strong> available once you sign in</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Accessibility Support</PageCardTitle>
            <PageCardText>
              If you have trouble using any part of the site because of a disability, tell us and we will do our best to help.
              Include the page you are on and a description of the issue so we can reproduce and fix it quickly.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Security & Privacy</PageCardTitle>
            <PageCardText>
              Do not send passwords or sensitive account information by email. For account-specific requests, sign in
              and use the secure contact form in your account settings.
            </PageCardText>
            <PageCardText className="text-sm text-gray-400 pt-6 border-t border-gray-700 mt-8">
              Last updated: 21 November 2025
            </PageCardText>
          </PageCardSection>

        </PageCard>

      </div>
    </main>
  );
}
