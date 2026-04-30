'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Terms() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm font-semibold mb-4 inline-block">
          ← Back to home
        </Link>

        <h1 className="text-5xl font-bold text-gray-900 mb-8">Terms of Service</h1>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Agreement to Terms
            </h2>
            <p className="text-gray-700">
              By accessing and using the Holsera website and services, you accept
              and agree to be bound by the terms and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Use License
            </h2>
            <p className="text-gray-700">
              Permission is granted to temporarily download one copy of the
              materials (information or software) on the Holsera website for
              personal, non-commercial transitory viewing only. This is the grant
              of a license, not a transfer of title, and under this license you
              may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mt-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Remove any copyright or other proprietary notations</li>
              <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Disclaimer
            </h2>
            <p className="text-gray-700">
              The materials on the Holsera website are provided "as is". Holsera
              makes no warranties, expressed or implied, and hereby disclaims and
              negates all other warranties including, without limitation, implied
              warranties or conditions of merchantability, fitness for a particular
              purpose, or non-infringement of intellectual property or other
              violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Limitations
            </h2>
            <p className="text-gray-700">
              In no event shall Holsera or its suppliers be liable for any damages
              (including, without limitation, damages for loss of data or profit, or
              due to business interruption) arising out of the use or inability to
              use the materials on Holsera's website.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Accuracy of Materials
            </h2>
            <p className="text-gray-700">
              The materials appearing on the Holsera website could include technical,
              typographical, or photographic errors. Holsera does not warrant that
              any of the materials on its website are accurate, complete, or current.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Links
            </h2>
            <p className="text-gray-700">
              Holsera has not reviewed all of the sites linked to its website and is
              not responsible for the contents of any such linked site. The inclusion
              of any link does not imply endorsement by Holsera of the site. Use of
              any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Modifications
            </h2>
            <p className="text-gray-700">
              Holsera may revise these terms of service for its website at any time
              without notice. By using this website, you are agreeing to be bound by
              the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Governing Law
            </h2>
            <p className="text-gray-700">
              These terms and conditions are governed by and construed in accordance
              with the laws of the jurisdiction where Holsera is located, and you
              irrevocably submit to the exclusive jurisdiction of the courts in that
              location.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
