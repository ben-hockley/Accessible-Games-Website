import { FaShieldAlt } from "react-icons/fa";
import { PageCard, PageCardSection, PageCardTitle, PageCardSubtitle, PageCardText, PageCardList } from "./ui/PageCard";
import { useEffect } from "react";

export default function PrivacyPolicyPage() {


  useEffect(() => {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, []);

  return (
    <main className="w-full flex justify-center px-4 pt-20 pb-10">
      <div className="w-full max-w-4xl">
        
        <div className="flex items-center gap-3 mb-8">
          <FaShieldAlt className="w-8 h-8 text-blue-500" />
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Privacy Policy
          </h1>
        </div>

        <PageCard>

          <PageCardSection>
            <PageCardTitle>Our Commitment to You</PageCardTitle>
            <PageCardText>
              We are committed to making this platform accessible to everyone
              and protecting your privacy. This policy explains what personal
              data we collect, why we collect it, and how we keep it safe.
            </PageCardText>
            <PageCardText>
              We've written this policy to be as clear and simple as possible.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>1. Our Commitment to Accessibility</PageCardTitle>
            <PageCardText>
              This policy, and our entire website, is designed to meet the Web Content
              Accessibility Guidelines (WCAG) AA standard. We believe everyone has 
              the right to privacy and to understand how their data is used, regardless 
              of disability.
            </PageCardText>
            <PageCardText>
              If you have any trouble reading or understanding this policy, please 
              Contact Us using the information at the end of this document.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>2. What Information We Collect</PageCardTitle>
            <PageCardText>
              We only collect the information we need to make the site work for you.
            </PageCardText>

            <PageCardSubtitle>Information You Give Us</PageCardSubtitle>

            <PageCardList>
              <li>
                <strong>Account Data:</strong> username, email, encrypted password.
              </li>
              <li>
                <strong>Public Profile Data:</strong> picture, banner, description.
              </li>
              <li>
                <strong>User Content:</strong> reviews, ratings, favourites/play-later lists.
              </li>
              <li>
                <strong>Accessibility Preferences:</strong> your saved accessibility settings.
              </li>
            </PageCardList>

            <PageCardSubtitle>Information We Collect Automatically</PageCardSubtitle>
            <PageCardText>
              <strong>Cookies:</strong> We use essential cookies to keep you logged in and 
              remember your accessibility preferences. We do not use tracking or advertising cookies.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>3. How We Use Your Information</PageCardTitle>

            <PageCardList>
              <li>To provide and personalise your experience</li>
              <li>To display your public profile and content</li>
              <li>To keep the platform safe</li>
              <li>To analyse anonymised data</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>4. How We Protect Your Information</PageCardTitle>

            <PageCardText>
              <strong>Password Protection:</strong> Your password is hashed and salted 
              using AES-256.
            </PageCardText>
            <PageCardText>
              <strong>Data Minimisation:</strong> We only collect the minimum data necessary.
            </PageCardText>
            <PageCardText>
              <strong>Compliance:</strong> We comply with GDPR and never sell your data.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>5. How Long We Keep Your Information</PageCardTitle>
            <PageCardText>
              Data is deleted 30 days after account removal unless legally required.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>6. Your Data Rights</PageCardTitle>

            <PageCardList>
              <li>Access</li>
              <li>Rectification</li>
              <li>Erasure</li>
              <li>Objection</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>7. Contact Us</PageCardTitle>

            <PageCardList>
              <li><strong>Email:</strong> privacy@accessiplay.com</li>
              <li><strong>Contact Form:</strong> available inside account settings</li>
            </PageCardList>

            <PageCardText className="text-sm text-gray-400 pt-6 border-t border-gray-700 mt-8">
              Last updated: 20 November 2025
            </PageCardText>
          </PageCardSection>

        </PageCard>

      </div>
    </main>
  );
}
