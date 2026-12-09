import React, { useEffect } from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-container">
      <div className="privacy-content">
        <div className="privacy-header">
          <span className="privacy-badge">Official Policy — Website &amp; Mobile App</span>
          <h1>Privacy Policy</h1>
          <p className="privacy-subtitle">
            <strong>Techaddaa Computer Institute (TechAddaa)</strong>
          </p>
          <p className="privacy-meta">
            Effective Date: December 9, 2026 &nbsp;|&nbsp; Last Updated: December 9, 2026
          </p>
        </div>

        <div className="privacy-section">
          <p>
            Welcome to <strong>Techaddaa Computer Institute</strong> (&ldquo;Tech Addaa&rdquo;,
            &ldquo;TechAddaa&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We
            operate the website{' '}
            <a href="https://www.techaddaa.in/" target="_blank" rel="noopener noreferrer">
              https://www.techaddaa.in/
            </a>{' '}
            and the <strong>TechAddaa</strong> mobile application (available on Google Play Store),
            which together provide student management, course enrollment, attendance tracking, fee
            management, and digital certificate issuance and verification services.
          </p>
          <p>
            We are committed to protecting your privacy and handling your personal data
            transparently and securely. By accessing our website or using the TechAddaa mobile
            application, you agree to the collection, use, and disclosure of information in
            accordance with this Privacy Policy.
          </p>
        </div>

        <div className="privacy-section">
          <h2>1. Information We Collect</h2>
          <p>
            To deliver a complete student management, learning, and certification experience across
            our website and mobile app, we collect the following categories of information:
          </p>
          <ul>
            <li>
              <strong>Personal &amp; Account Information:</strong> Full name, email address, phone
              number, student/user ID, profile photograph (if provided), login credentials
              (stored in encrypted/hashed form), and basic demographic details provided during
              registration or admission.
            </li>
            <li>
              <strong>Academic &amp; Student Management Data:</strong> Enrolled courses, batch
              assignments, attendance records, coursework/exam progress, and teacher/admin
              feedback.
            </li>
            <li>
              <strong>Certificate Information:</strong> Course completion status, certificate
              serial/reference numbers, issue dates, and digital certificate records used for
              downloading and verifying authentic credentials.
            </li>
            <li>
              <strong>Fee &amp; Payment Information:</strong> Fee structure, payment status,
              receipts, order IDs, and transaction references. Sensitive payment credentials (such
              as credit/debit card numbers, net banking, or UPI PINs) are processed directly by
              authorized third-party payment gateways and are never stored on our servers.
            </li>
            <li>
              <strong>Communications &amp; Support Data:</strong> Messages, queries, feedback, or
              support requests you send us via the app, website, email, or telephone.
            </li>
            <li>
              <strong>Device, Log &amp; Technical Data:</strong> IP address, browser type, device
              model, operating system version, app version, crash reports, and session tokens or
              cookies required to keep you signed in and maintain platform security.
            </li>
          </ul>
        </div>

        <div className="privacy-section">
          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information strictly for legitimate educational and operational purposes, including:</p>
          <ul>
            <li>Creating, authenticating, and managing student, teacher, and administrator accounts.</li>
            <li>Managing course enrollments, class schedules, attendance, and academic progress.</li>
            <li>Generating, issuing, storing, and verifying official TechAddaa course certificates.</li>
            <li>Processing course fees, generating fee receipts, and maintaining payment records.</li>
            <li>Sending important academic notices, class updates, fee reminders, and support replies.</li>
            <li>Improving app performance, fixing bugs, preventing fraud, and ensuring platform security.</li>
            <li>Complying with applicable laws, regulations, and legal obligations.</li>
          </ul>
        </div>

        <div className="privacy-section">
          <h2>3. Data Sharing &amp; Third-Party Services</h2>
          <p>
            <strong>We do not sell, rent, or trade your personal information</strong> to third
            parties for marketing or advertising purposes. We may share data only in the following
            limited circumstances:
          </p>
          <ul>
            <li>
              <strong>Trusted Service Providers:</strong> We use secure third-party infrastructure
              (such as cloud hosting, database storage, authentication, and payment gateway
              providers) solely to operate the website and mobile app. These providers are bound by
              strict confidentiality and data-protection obligations.
            </li>
            <li>
              <strong>Certificate Verification:</strong> When a certificate ID is queried through
              our verification system, limited details (such as student name, course name, and
              validity status) may be displayed to confirm authenticity.
            </li>
            <li>
              <strong>Legal &amp; Safety Requirements:</strong> We may disclose information if
              required by law, court order, or government authority, or to protect the rights,
              property, and safety of TechAddaa, our students, or the public.
            </li>
          </ul>
        </div>

        <div className="privacy-section">
          <h2>4. Data Security</h2>
          <p>
            We implement industry-standard administrative, technical, and physical safeguards to
            protect your personal data against unauthorized access, alteration, disclosure, or
            destruction. These measures include encrypted HTTPS/TLS data transmission, hashed
            passwords, role-based access controls for student/teacher/admin portals, and regular
            security monitoring. However, no method of electronic transmission or storage is 100%
            secure, and we encourage users to keep their login credentials confidential.
          </p>
        </div>

        <div className="privacy-section">
          <h2>5. Data Retention</h2>
          <p>
            We retain your personal and academic information for as long as your account is active
            or as necessary to provide educational services, resolve disputes, enforce our
            agreements, and maintain authentic academic and certificate verification records. When
            data is no longer required, we securely delete or anonymize it.
          </p>
        </div>

        <div className="privacy-section privacy-highlight-box" id="account-deletion">
          <h2>6. Account Deletion &amp; Your Data Rights</h2>
          <p>
            You have the right to access, update, or request the deletion of your personal data and
            TechAddaa account at any time.
          </p>
          <p>
            <strong>How to Request Account &amp; Data Deletion:</strong>
          </p>
          <ul>
            <li>
              <strong>By Email:</strong> Send an email to{' '}
              <a href="mailto:techaddaainstitute@gmail.com?subject=Account%20Deletion%20Request">
                techaddaainstitute@gmail.com
              </a>{' '}
              with the subject line <strong>&ldquo;Account Deletion Request&rdquo;</strong> and
              include your registered full name, email address, and phone number.
            </li>
            <li>
              <strong>By Phone:</strong> Call us at{' '}
              <a href="tel:+919808125085">+91 9808125085</a> to verify your identity and submit a
              deletion request.
            </li>
          </ul>
          <p>
            Upon verifying your identity, we will permanently delete your account profile, login
            credentials, and associated personal data within <strong>7 to 15 business days</strong>.
            Please note that certain minimal records (such as statutory fee/tax invoices or issued
            certificate verification logs) may be retained only where required by applicable law or
            institutional audit obligations.
          </p>
        </div>

        <div className="privacy-section">
          <h2>7. Children&apos;s Privacy</h2>
          <p>
            Our services are intended for students enrolling in computer education and skill
            development programs. For students under the age of 18 (or the applicable age of
            majority), registration and use of our platform should occur with the involvement and
            consent of a parent or legal guardian. We do not knowingly collect personal information
            from children under 13 without verifiable parental consent. If you believe a child
            has provided us with personal data without consent, please contact us immediately so we
            can remove it.
          </p>
        </div>

        <div className="privacy-section">
          <h2>8. Cookies &amp; Local Storage</h2>
          <p>
            Our website and web-based portals use essential cookies and browser local storage to
            maintain user sessions, remember login states, and ensure smooth navigation. You can
            manage or clear cookies through your browser settings, though disabling essential
            cookies may affect login and dashboard functionality.
          </p>
        </div>

        <div className="privacy-section">
          <h2>9. Third-Party Links</h2>
          <p>
            Our website or app may contain links to external websites or services (such as map
            locations, social media pages, or payment portals). We are not responsible for the
            privacy practices or content of those external sites and encourage you to review their
            privacy policies separately.
          </p>
        </div>

        <div className="privacy-section">
          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our
            practices, app features, or legal requirements. Any updates will be posted on this page
            with a revised &ldquo;Last Updated&rdquo; date. We encourage you to review this page
            periodically.
          </p>
        </div>

        <div className="privacy-section">
          <h2>11. Contact Us &amp; Grievance Redressal</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy, your
            personal data, or account deletion, please contact us:
          </p>
        </div>

        <div className="privacy-footer">
          <h3>Techaddaa Computer Institute</h3>
          <p>
            <strong>Website:</strong>{' '}
            <a href="https://www.techaddaa.in/" target="_blank" rel="noopener noreferrer">
              https://www.techaddaa.in/
            </a>
          </p>
          <p>
            <strong>Email (Support &amp; Account Deletion):</strong>{' '}
            <a href="mailto:techaddaainstitute@gmail.com">techaddaainstitute@gmail.com</a>
          </p>
          <p>
            <strong>Phone:</strong>{' '}
            <a href="tel:+919808125085">+91 9808125085</a>
          </p>
          <p>
            <strong>Address:</strong> 2 Giraj Enclave, Andrews Crossing, Balkeshwar Road, Agra,
            Uttar Pradesh 282005, India
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
