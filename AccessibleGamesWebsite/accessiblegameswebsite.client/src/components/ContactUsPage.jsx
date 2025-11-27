import { FaEnvelope, FaPhone } from "react-icons/fa";
import { useEffect } from "react";
import { PageCard, PageCardSection, PageCardTitle, PageCardText, PageCardList } from "./ui/PageCard";

export default function ContactUsPage() {

// Scroll to the top of the page when accessed (e.g. through the link in the footer)
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);
  return (
    <main className="w-full flex justify-center px-4 pt-20 pb-10">
      <div className="w-full max-w-4xl">

        <div className="flex items-center gap-3 mb-8">
          <FaEnvelope className="w-8 h-8 text-blue-500" />
          <h1 className="text-4xl font-bold tracking-tight dark:text-white">
            Contact Us
          </h1>
        </div>

        <PageCard>

          <PageCardSection>
            <PageCardTitle>Get in Touch</PageCardTitle>
            <PageCardText>
              Have a question, feedback, or accessibility concern? We'd love to hear from you.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Contact Options</PageCardTitle>
            <PageCardList>
              <li><strong>Email us directly:</strong> <a href="mailto:support@accessiplay.com">support@accessiplay.com</a></li>
              <li><strong>For accessibility issues:</strong>  <a href="mailto:accessibility@accessiplay.co.uk">accessibility@accessiplay.co.uk</a></li>

              {/* Conditionally change this section based on user sign-in status */}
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

          {/* IMPORTANT: Make this section ONLY visible when the user is signed in */}
          <PageCardSection>
            <PageCardTitle>Contact Form</PageCardTitle>
            <PageCardText role="status" className="text-sm text-yellow-800 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200 p-3 rounded mb-4 border border-yellow-300">
              <strong>Note:</strong> The contact form is not available yet. Please contact us by email at <a href="mailto:support@accessiplay.com" className="underline">support@accessiplay.com</a> for the time being.
            </PageCardText>
            <PageCardText>
                <input type="text" placeholder="Your Name" className="w-full mb-4 p-2 border border-gray-300 rounded" />
                <input type="text" placeholder="Subject" className="w-full mb-4 p-2 border border-gray-300 rounded" />
                <textarea placeholder="Your Message" className="w-full mb-4 p-2 border border-gray-300 rounded h-32"></textarea>
                <button className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">Send Message</button>    
            </PageCardText>
          </PageCardSection>

        </PageCard>

      </div>
    </main>
  );
}
