'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Policy() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-12">
          <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm font-semibold mb-4 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Platform Governance & Policy
          </h1>
          <p className="text-xl text-gray-600">
            Holsera Platform Governance & Policy Framework
          </p>
        </motion.div>

        <div className="prose prose-lg max-w-none">
          {/* Section 1 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              1. DEFINITIONS
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <p>
                <strong>Platform</strong> refers to Holsera, including all associated systems, applications, and services.
              </p>
              <p>
                <strong>Company</strong> refers to Holsera and its parent entity, HolyKorp.
              </p>
              <p>
                <strong>User</strong> refers to any individual or entity accessing or using the Platform.
              </p>
              <p>
                <strong>Buyer</strong> refers to a User initiating payment for a product or service.
              </p>
              <p>
                <strong>Seller</strong> refers to a User offering a product or service.
              </p>
              <p>
                <strong>Transaction</strong> refers to any agreement facilitated through the Platform.
              </p>
              <p>
                <strong>Escrow</strong> refers to the temporary holding of funds under predefined conditions.
              </p>
            </div>
          </motion.section>

          {/* Section 2 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              2. PLATFORM ROLE AND SCOPE
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <p>
                Holsera operates as a secure digital escrow infrastructure facilitating conditional transactions between Users.
              </p>
              <h3 className="text-xl font-bold text-gray-900 mt-6">The Platform:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Provides escrow-based payment holding</li>
                <li>Enables structured verification before fund release</li>
                <li>Facilitates dispute resolution processes</li>
              </ul>
              <h3 className="text-xl font-bold text-gray-900 mt-6">The Platform does not:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Act as a contractual party between Users</li>
                <li>Guarantee quality, delivery, or legality of goods/services</li>
                <li>Provide legal, financial, or advisory services</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 3 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              3. USER ELIGIBILITY AND REGISTRATION
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Users must:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Be at least 18 years of age or meet legal age requirements</li>
                <li>Provide accurate, complete, and verifiable information</li>
                <li>Maintain up-to-date account details</li>
              </ul>
              <h3 className="text-xl font-bold text-gray-900 mt-6">The Company reserves the right to:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Reject or suspend registrations</li>
                <li>Require additional verification at any stage</li>
                <li>Restrict access based on compliance or jurisdiction</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 4 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              4. ACCOUNT SECURITY AND MANAGEMENT
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Users are responsible for:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Protecting login credentials</li>
                <li>All actions conducted under their account</li>
                <li>Reporting unauthorized access immediately</li>
              </ul>
              <h3 className="text-xl font-bold text-gray-900 mt-6">The Platform may:</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Enforce multi-factor authentication</li>
                <li>Monitor account activity and device access</li>
                <li>Restrict or suspend accounts if suspicious behavior is detected</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 5 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              5. TRANSACTION FRAMEWORK
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5.1 Transaction Formation</h3>
                <p className="text-gray-700">
                  Transactions are formed when Buyer and Seller agree on:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Scope of service or product</li>
                  <li>Delivery conditions</li>
                  <li>Verification requirements</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5.2 Escrow Handling</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Funds are deposited by the Buyer into escrow</li>
                  <li>Funds remain secured until conditions are fulfilled</li>
                  <li>Funds are inaccessible during escrow holding</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5.3 Verification Process</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Buyer is granted a defined verification period</li>
                  <li>Verification includes inspection, testing, or confirmation</li>
                  <li>Lack of response may trigger automated system decisions</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5.4 Settlement</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Funds are released upon successful verification</li>
                  <li>Settlement is executed via integrated payment systems</li>
                  <li>Processing times depend on payment providers</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Section 6 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              6. DISPUTE RESOLUTION POLICY
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6.1 Dispute Initiation</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Disputes must be submitted within the defined timeframe</li>
                  <li>Claims must include detailed explanations and evidence</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6.2 Evidence Requirements</h3>
                <p className="text-gray-700">Evidence may include:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Platform communication logs</li>
                  <li>Screenshots, recordings, or reports</li>
                  <li>Delivery confirmations or technical results</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6.3 Review Process</h3>
                <p className="text-gray-700">The Platform evaluates:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Transaction data</li>
                  <li>Communication history</li>
                  <li>Submitted evidence</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6.4 Resolution Outcomes</h3>
                <p className="text-gray-700">Possible outcomes include:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Full payment release to Seller</li>
                  <li>Full refund to Buyer</li>
                  <li>Partial allocation based on findings</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6.5 Final Determination</h3>
                <p className="text-gray-700">
                  All decisions issued by the Platform are final and binding.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Section 7 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              7. PROHIBITED ACTIVITIES
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <p>Users are prohibited from:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Engaging in fraud or deception</li>
                <li>Misrepresenting services or products</li>
                <li>Conducting illegal transactions</li>
                <li>Attempting to bypass escrow mechanisms</li>
                <li>Using unauthorized or stolen payment methods</li>
              </ul>
              <p className="mt-6">Violations may result in:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Immediate account suspension</li>
                <li>Termination of services</li>
                <li>Restriction or forfeiture of funds</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 8 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              8. FRAUD PREVENTION AND RISK MANAGEMENT
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <p>The Platform utilizes:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Behavioral monitoring systems</li>
                <li>Transaction analysis tools</li>
                <li>Risk scoring mechanisms</li>
              </ul>
              <p className="mt-6">The Company may:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Delay or block transactions</li>
                <li>Freeze accounts or funds</li>
                <li>Require additional verification</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 9 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              9. IDENTITY VERIFICATION (KYC POLICY)
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <p>Users may be required to submit:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Government-issued identification</li>
                <li>Proof of address</li>
                <li>Payment method validation</li>
              </ul>
              <p className="mt-6">Verification may be:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Required before or during transactions</li>
                <li>Conducted automatically or manually</li>
              </ul>
              <p className="mt-6">Failure to comply may result in restricted access.</p>
            </div>
          </motion.section>

          {/* Section 10 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              10. DATA PRIVACY AND PROTECTION
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">10.1 Data Collection</h3>
                <p className="text-gray-700">The Platform collects:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Personal identification data</li>
                  <li>Transactional records</li>
                  <li>Device and usage information</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">10.2 Data Usage</h3>
                <p className="text-gray-700">Data is used for:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Platform functionality</li>
                  <li>Security and fraud prevention</li>
                  <li>Compliance and reporting</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">10.3 Data Security</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Controlled access systems</li>
                  <li>Continuous monitoring of infrastructure</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">10.4 Data Retention</h3>
                <p className="text-gray-700">Data is retained based on:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                  <li>Legal requirements</li>
                  <li>Operational needs</li>
                  <li>Risk management policies</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Section 11 */}
          <motion.section variants={itemVariants} className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              11. PAYMENT POLICY
            </h2>
            <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 space-y-4">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Payments are processed through authorized third-party providers</li>
                <li>The Platform does not store full payment credentials</li>
                <li>Applicable fees are disclosed prior to transaction confirmation</li>
              </ul>
              <p className="mt-6">Chargebacks may result in:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Account restrictions</li>
                <li>Investigation procedures</li>
              </ul>
            </div>
          </motion.section>

          {/* Section 12-20 */}
          {[
            { num: '12', title: 'FEES AND PRICING', content: 'The Platform may apply transaction fees, dispute handling fees, and premium service charges. All fees are presented before confirmation.' },
            { num: '13', title: 'INTELLECTUAL PROPERTY', content: 'All Platform elements, including software, branding, content and design, are owned exclusively by the Company. Unauthorized use is prohibited.' },
            { num: '14', title: 'SERVICE AVAILABILITY', content: 'The Platform does not guarantee continuous availability or uninterrupted or error-free service. Maintenance or external factors may affect performance.' },
            { num: '15', title: 'LIMITATION OF LIABILITY', content: 'The Company is not liable for indirect or consequential damages, loss of profits or business, or user actions or third-party conduct. Liability is limited to the extent permitted by law.' },
            { num: '16', title: 'INDEMNIFICATION', content: 'Users agree to indemnify the Company against claims arising from misuse, violations of policies, or disputes between Users.' },
            { num: '17', title: 'ACCOUNT TERMINATION', content: 'The Company may suspend or terminate accounts, restrict access or functionality, or retain funds pending investigation. Grounds include policy violations, fraud detection, or legal/regulatory requirements.' },
            { num: '18', title: 'COMPLIANCE AND REGULATION', content: 'The Platform operates in accordance with Anti-Money Laundering (AML) standards, Know Your Customer (KYC) requirements, and data protection regulations.' },
            { num: '19', title: 'GOVERNING LAW', content: 'All policies are governed by applicable jurisdictional laws. Disputes may be resolved through courts of competent jurisdiction or arbitration where applicable.' },
            { num: '20', title: 'POLICY MODIFICATIONS', content: 'The Company reserves the right to update or modify policies, notify Users of significant changes, and enforce updated terms upon continued use.' },
          ].map((section) => (
            <motion.section key={section.num} variants={itemVariants} className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {section.num}. {section.title}
              </h2>
              <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
                <p className="text-gray-700">{section.content}</p>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Footer CTA */}
        <motion.div variants={itemVariants} className="mt-16 p-8 bg-blue-50 rounded-lg border border-blue-200 text-center">
          <p className="text-gray-700 mb-4">
            Questions about our policies? Contact our legal team.
          </p>
          <a
            href="mailto:legal@holsera.io"
            className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-900 text-white font-bold rounded-lg hover:shadow-lg transition"
          >
            Contact Legal Team
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
