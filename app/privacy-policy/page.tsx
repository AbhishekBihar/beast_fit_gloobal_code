
import type { Metadata } from "next";
import LegalPage from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("Privacy Policy", "Learn how Beast Fit Global handles personal information when you visit the website, contact the team or use our services.", "/privacy-policy"),
  robots: { index: false, follow: true },
};

export default function RefundCancellationPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      sections={[
        {
          title: "1. General Policy",
          content: (
            <p>
              Beast Fit Global aims to provide transparent and reliable
              fitness and wellness services. This policy explains the
              rules regarding service cancellations, refunds, session
              rescheduling, and subscription cancellations.
            </p>
          ),
        },
        {
          title: "2. Refund Eligibility",
          content: (
            <>
              <p>Refund requests may be considered under the following circumstances:</p>
              <ul>
                <li>Duplicate or accidental payments.</li>
                <li>
                  Payment deducted but service not activated due to a
                  technical or operational issue attributable to us.
                </li>
                <li>
                  Cancellation of a purchased service by Beast Fit
                  Global without an appropriate alternative arrangement.
                </li>
                <li>
                  Other circumstances where a refund is required under
                  applicable laws.
                </li>
              </ul>
            </>
          ),
        },
        {
          title: "3. Non-Refundable Services",
          content: (
            <>
              <p>
                Except where required by law or expressly agreed otherwise:
              </p>
              <ul>
                <li>Completed sessions are non-refundable.</li>
                <li>Services already delivered are generally non-refundable.</li>
                <li>
                  Personalized workout or fitness plans already
                  prepared and delivered may not qualify for refunds.
                </li>
                <li>
                  Missed sessions without prior notice may not qualify
                  for refunds.
                </li>
                <li>
                  Change of personal preference after service
                  commencement does not automatically qualify for a refund.
                </li>
              </ul>
              <p>
                Applicable refund restrictions will be communicated
                before purchase.
              </p>
            </>
          ),
        },
        {
          title: "4. Session Cancellation & Rescheduling",
          content: (
            <ul>
              <li>
                Clients must provide at least 24 hours&apos; prior notice
                for session cancellation or rescheduling.
              </li>
              <li>
                Late cancellations or missed sessions may be treated
                as completed sessions.
              </li>
              <li>Rescheduling is subject to coach availability.</li>
              <li>
                If a coach cancels a scheduled session, a replacement
                session or suitable alternative will be provided.
              </li>
              <li>
                Genuine emergencies may be considered on a
                case-by-case basis.
              </li>
            </ul>
          ),
        },
        {
          title: "5. Subscription Cancellation",
          content: (
            <ul>
              <li>
                Clients may request cancellation of recurring
                subscriptions before the next billing date.
              </li>
              <li>
                Once cancellation is successfully processed, future
                subscription renewals will be stopped.
              </li>
              <li>
                Cancellation of future renewals does not automatically
                qualify previously paid amounts for a refund.
              </li>
              <li>
                Refund eligibility will be determined according to
                this policy and applicable laws.
              </li>
            </ul>
          ),
        },
        {
          title: "6. Refund Request Process",
          content: (
            <>
              <p>
                To request a refund, clients must contact our official
                support team and provide the following details:
              </p>
              <ul>
                <li>Full Name.</li>
                <li>Registered Email Address.</li>
                <li>Contact Number.</li>
                <li>Purchased Service or Package.</li>
                <li>Payment Transaction ID.</li>
                <li>Reason for Refund.</li>
              </ul>
              <p>
                All refund requests will be reviewed and verified by
                our team before approval.
              </p>
            </>
          ),
        },
        {
          title: "7. Refund Processing Time",
          content: (
            <p>
              Beast Fit Global will process and issue all eligible and
              approved refunds within 45 calendar days from the date
              of refund approval.
              <br /><br />
              Once approved, the refund will be initiated through the
              original payment method or another mutually agreed
              payment method, where applicable.
              <br /><br />
              The actual time taken for the refunded amount to appear
              in the client&apos;s account may depend on the payment gateway
              or banking institution.
              <br /><br />
              Any mandatory statutory refund deadlines will be followed.
            </p>
          ),
        },
        {
          title: "8. Package Validity & Unused Sessions",
          content: (
            <ul>
              <li>
                Every fitness package or subscription may have a
                specified validity period.
              </li>
              <li>
                Clients are expected to use their sessions within the
                communicated validity period.
              </li>
              <li>
                Unused sessions may expire after the package validity
                period unless an extension or alternative arrangement
                is agreed upon or required by law.
              </li>
            </ul>
          ),
        },
        {
          title: "9. Special Circumstances",
          content: (
            <p>
              Medical emergencies and other genuine unforeseen
              circumstances may be considered individually.
              <br /><br />
              Beast Fit Global reserves the right to review such
              requests fairly and provide an appropriate solution in
              accordance with applicable laws.
            </p>
          ),
        },
        {
          title: "10. Policy Updates",
          content: (
            <p>
              Beast Fit Global reserves the right to modify or update
              this Refund & Cancellation Policy when necessary.
              <br /><br />
              Any revised policy will be published on our official
              website with the updated effective date.
            </p>
          ),
        },
        {
          title: "11. Contact Us",
          content: (
            <>
              <p>
                For refund, cancellation, subscription, or
                payment-related queries, please contact us:
              </p>
              <ul>
                <li>Company Name: Beast Fit Global</li>
                <li>Location: Delhi, India</li>
                <li>
                  Email Address: [Enter Official Business Email]
                </li>
                <li>
                  Website: [Enter Official Website URL]
                </li>
                <li>
                  Contact Number: [Enter Official Business Contact Number]
                </li>
                <li>
                  Customer Support: [Enter Customer Support Details]
                </li>
              </ul>
              <p>
                Thank you for choosing Beast Fit Global.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
