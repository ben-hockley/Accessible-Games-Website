import { FaEnvelope, FaPhone } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useAuth } from "./AuthenticationProvider";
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
            <PageCardText>
              {/* Only show the feedback form to signed-in users */}
              <AuthOnlyFeedback />
            </PageCardText>
          </PageCardSection>

        </PageCard>

      </div>
    </main>
  );
}

  function parseJwt(token) {
    try {
      const payload = token.split('.')[1];
      // Add padding for base64 if required
      const padded = payload.padEnd(payload.length + (4 - (payload.length % 4)) % 4, '=');
      const json = atob(padded.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function extractUserIdFromToken(token) {
    if (!token) return null;
    const claims = parseJwt(token);
    if (!claims) return null;
    // Common claim keys that may contain the user id
    const candidates = ['sub', 'nameid', 'id', 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
    for (const key of candidates) {
      if (claims[key]) return claims[key];
    }
    // Also try scanning values for the raw NameIdentifier claim key variants
    for (const k of Object.keys(claims)) {
      if (k.toLowerCase().includes('nameidentifier') || k.toLowerCase().includes('nameid')) return claims[k];
    }
    return null;
  }

  function FeedbackForm() {
    const [name, setName] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      // If user has a cached username in localStorage (optional), prefill name
      try {
        const maybeName = localStorage.getItem('username');
        if (maybeName) setName(maybeName);
      } catch {
        // ignore
      }
    }, []);

    const submit = async (e) => {
      e.preventDefault();
      setLoading(true);
      setStatus(null);

      try {
        const token = localStorage.getItem('accessToken');
        const userId = extractUserIdFromToken(token) ?? 'none';
        const today = new Date().toISOString().slice(0, 10); // yyyy-MM-dd

        const payload = {
          feedbackId: 0,
          name,
          subject,
          message,
          feedbackDate: today,
          userId: userId
        };

        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch('http://localhost:5290/api/feedbacks', {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        if (res.status === 201 || res.status === 200) {
          setStatus({ type: 'success', message: 'Feedback sent — thank you!' });
          setName(''); setSubject(''); setMessage('');
        } else {
          const body = await res.json().catch(() => null);
          setStatus({ type: 'error', message: (body && body.message) ? body.message : `Failed to submit feedback (status ${res.status}).` });
        }
      } catch {
        setStatus({ type: 'error', message: 'Network error while sending feedback.' });
      } finally {
        setLoading(false);
      }
    };

    return (
      <form onSubmit={submit} className="space-y-4">
        {status && (
          <div role="alert" className={`p-3 rounded ${status.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {status.message}
          </div>
        )}
        <input aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your Name" className="w-full mb-0 p-2 border border-gray-300 rounded" />
        <input aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} type="text" placeholder="Subject" className="w-full mb-0 p-2 border border-gray-300 rounded" />
        <textarea aria-label="Your message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Your Message" className="w-full mb-0 p-2 border border-gray-300 rounded h-32"></textarea>
        <div className="flex gap-2">
          <button disabled={loading} type="submit" className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200">{loading ? 'Sending…' : 'Send Message'}</button>
        </div>
      </form>
    );
  }

    function AuthOnlyFeedback() {
      const { isLoggedIn } = useAuth();

      if (!isLoggedIn) {
        return (
          <div className="text-sm text-gray-600">
            Please sign in to use the contact form. Sign in at the top-right of the site.
          </div>
        );
      }

      return <FeedbackForm />;
    }


