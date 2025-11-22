import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  PageCard,
  PageCardSection,
  PageCardTitle,
  PageCardSubtitle,
  PageCardText,
  PageCardList
} from "../components/ui/PageCard";

export default function AccessibilityStatementPage() {
  const navigate = useNavigate();
  useEffect(() => {
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, []);

  return (
    <main className="w-full flex justify-center px-4 pt-24 pb-12">
      <div className="w-full max-w-4xl space-y-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Accessibility Statement
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Last updated: 28 October 2025
          </p>
        </div>

        <PageCard>

          <PageCardSection>
            <PageCardTitle>Our Commitment to Accessibility</PageCardTitle>
            <PageCardText>
              AccessiPlay is committed to ensuring digital accessibility for all users. 
              We continuously work to improve the experience and apply relevant accessibility standards.
            </PageCardText>

            <PageCardSubtitle className="flex items-center gap-2">
              <FaCheckCircle className="text-green-600 dark:text-green-400" />
              WCAG AA Compliance
            </PageCardSubtitle>
            <PageCardText>
              We strive to conform to WCAG 2.1 Level AA guidelines.
            </PageCardText>

            <PageCardSubtitle className="flex items-center gap-2">
              <FaCheckCircle className="text-green-600 dark:text-green-400" />
              Inclusive Design Philosophy
            </PageCardSubtitle>
            <PageCardText>
              Our platform is built for users with hearing, dexterity, and visual impairments.
            </PageCardText>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Accessibility Features</PageCardTitle>
            <PageCardText>
              The following features help ensure the platform is usable for everyone:
            </PageCardText>

            <PageCardSubtitle>For Users with Dexterity Impairments</PageCardSubtitle>
            <PageCardList>
              <li><strong>Voice Navigation:</strong> Navigate entirely through voice</li>
              <li><strong>Voice Search:</strong> Search games hands-free</li>
              <li><strong>Keyboard Navigation:</strong> Full keyboard support</li>
              <li><strong>Large Touch Targets:</strong> Easy-to-tap controls</li>
              <li><strong>Focus Indicators:</strong> Clear focus rings</li>
            </PageCardList>

            <PageCardSubtitle>For Users with Hearing Impairments</PageCardSubtitle>
            <PageCardList>
              <li><strong>Visual Feedback:</strong> All audio cues have visual alternatives</li>
              <li><strong>Text Transcripts:</strong> Real-time transcript display</li>
              <li><strong>No Audio-Only Content:</strong> All data available visually</li>
              <li><strong>Visual Alerts:</strong> Clear error + confirmation indicators</li>
            </PageCardList>

            <PageCardSubtitle>For Users with Visual Impairments</PageCardSubtitle>
            <PageCardList>
              <li><strong>Screen Reader Friendly:</strong> ARIA + semantic HTML</li>
              <li><strong>High Contrast Modes:</strong> Light + dark mode accessible</li>
              <li><strong>Colorblind Support:</strong> Protanopia/Deuteranopia/Tritanopia modes</li>
              <li><strong>Resizable Text:</strong> Up to 200% scale</li>
              <li><strong>Alt Text Everywhere:</strong> All images described properly</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Game Accessibility Information</PageCardTitle>
            <PageCardText>We tag games with useful accessibility metadata:</PageCardText>
            <PageCardList>
              <li>Blind-friendly titles</li>
              <li>Voice-compatible games</li>
              <li>Colorblind-safe designs</li>
              <li>One-handed play support</li>
              <li>Subtitle support</li>
              <li>No time pressure modes</li>
              <li>Customisable controls</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Technical Specifications</PageCardTitle>

            <PageCardSubtitle>Browser Compatibility</PageCardSubtitle>
            <PageCardList>
              <li>Chrome, Edge, Firefox, Safari</li>
              <li>NVDA, JAWS</li>
              <li>VoiceOver (iOS/macOS)</li>
              <li>TalkBack (Android)</li>
            </PageCardList>

            <PageCardSubtitle>Standards Compliance</PageCardSubtitle>
            <PageCardList>
              <li>WCAG 2.1 AA</li>
              <li>ARIA 1.2</li>
              <li>UK Equality Act 2010</li>
              <li>Section 508</li>
            </PageCardList>
          </PageCardSection>

          <PageCardSection>
            <PageCardTitle>Feedback and Contact</PageCardTitle>
            <PageCardText>
              If you experience accessibility barriers, contact us:
            </PageCardText>
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <p className="text-blue-900 dark:text-blue-100 font-medium">
                <strong>Email:</strong> accessibility@accessiplay.co.uk
              </p>
              <p className="text-sm text-blue-900 dark:text-blue-100 mt-2">
                We aim to respond within 2 business days.
              </p>
            </div>
          </PageCardSection>

          <div className="text-center pt-6 not-prose">
            <button onClick={() => navigate("/")}
            className="text-primary hover:underline dark:text-blue-400 text-sm">
                Back to Home
            </button>
        </div>


        </PageCard>

      </div>
    </main>
  );
}
