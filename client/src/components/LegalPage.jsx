function LegalPage({ email }) {
  return (
    <div className="flex h-full w-full flex-col gap-10 p-6 max-w-4xl mx-auto text-justify">
      {/* Copyright */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Copyright & Legal Notice</h2>
        <p className="text-lg font-thin tracking-wide mb-2">
          © 2025 Your Company Name. All rights reserved. All content on this
          website, including text, images, graphics, logos, videos, software,
          and other materials, is the property of Your Company Name and is
          protected under copyright, trademark, and other intellectual property
          laws worldwide.
        </p>
        <p className="text-lg font-thin tracking-wide">
          Unauthorized copying, reproduction, distribution, modification, or use
          of any content without prior written permission is strictly
          prohibited. By accessing or using this website, you agree to comply
          with all applicable laws and our Terms of Service. Use of this site
          does not grant any license or rights to the content, software, or
          services provided herein.
        </p>
      </section>

      {/* Privacy Policy */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Privacy Policy</h2>
        <p className="text-lg font-thin tracking-wide mb-2">
          Your privacy is important to us. We collect only the information
          necessary to provide and improve our services. This may include your
          name, email, usage data, browser information, and any other
          information you provide voluntarily.
        </p>
        <p className="text-lg font-thin tracking-wide mb-2">
          We do not sell, trade, or rent your personal information to third
          parties. Your data may be stored securely and used only to enhance
          your experience, provide support, improve our services, and comply
          with legal obligations.
        </p>
        <p className="text-lg font-thin tracking-wide">
          By using our website, you consent to the collection and use of your
          information as described in this Privacy Policy. We recommend
          reviewing this policy periodically for updates. For full details,
          please visit our dedicated Privacy Policy page.
        </p>
      </section>

      {/* Terms of Service / Disclaimer */}
      <section>
        <h2 className="text-3xl font-bold mb-4">
          Terms of Service / Disclaimer
        </h2>
        <p className="text-lg font-thin tracking-wide mb-2">
          By using this website, you agree to our Terms of Service. We make no
          warranties regarding the accuracy, completeness, or reliability of any
          content. All information is provided for general informational
          purposes only and should not be considered professional advice.
        </p>
        <p className="text-lg font-thin tracking-wide mb-2">
          Your use of this site is at your own risk. We are not liable for any
          direct, indirect, incidental, consequential, or punitive damages
          arising from your access to or use of the website, including loss of
          data, profits, or other losses.
        </p>
        <p className="text-lg font-thin tracking-wide">
          We reserve the right to modify, suspend, or discontinue any part of
          the website at any time without notice. Continued use of the website
          constitutes acceptance of any updated Terms of Service.
        </p>
      </section>

      {/* Cookie Policy */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Cookie Policy</h2>
        <p className="text-lg font-thin tracking-wide mb-2">
          This website uses cookies and similar technologies to enhance user
          experience, analyze site traffic, and provide personalized content.
          Cookies are small files stored on your device that help us understand
          your preferences.
        </p>
        <p className="text-lg font-thin tracking-wide">
          You may disable cookies in your browser settings; however, some parts
          of the site may not function correctly if cookies are disabled. By
          using our website, you consent to our use of cookies in accordance
          with this policy.
        </p>
      </section>

      {/* Intellectual Property & Usage */}
      <section>
        <h2 className="text-3xl font-bold mb-4">
          Intellectual Property & Usage
        </h2>
        <p className="text-lg font-thin tracking-wide mb-2">
          All software, code, and design elements provided on this website are
          protected by copyright and other intellectual property laws. You may
          not copy, modify, distribute, or use them for commercial purposes
          without explicit permission.
        </p>
        <p className="text-lg font-thin tracking-wide">
          For any inquiries regarding content usage, licensing, or permissions,
          please contact us at{" "}
          <span className="font-semibold">
            {" "}
            <a href={`mailto:${email}`}>contact@{email}</a>
          </span>
          .
        </p>
      </section>

      {/* Contact */}
      <section>
        <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
        <p className="text-lg font-thin tracking-wide">
          If you have questions about this legal notice, privacy, or terms of
          service, please reach out to us: <br />
          Email:{" "}
          <span className="font-semibold">
            <a href={`mailto:${email}`}>contact@{email}</a>
          </span>
          <br />
          Address: 123 Your Street, City, Country
        </p>
      </section>
    </div>
  );
}

export default LegalPage;
