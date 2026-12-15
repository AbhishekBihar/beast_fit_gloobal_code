
import type { Metadata } from "next";
import LegalPage from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata("Fitness & Wellness Disclaimer", "Read the medical, fitness, nutrition, exercise and wellness disclaimer for Beast Fit Global.", "/disclaimer"),
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      sections={[
        {
          title: "Introduction",
          content: (
            <p>
              Beast Fit Global, based in Delhi, India, provides online
              fitness coaching, exercise guidance and general wellness
              services to clients in India and internationally. By
              accessing, participating in or using our fitness
              programmes, website, workout sessions, nutritional
              guidance or other wellness resources, you acknowledge and
              agree to the following disclaimers.
            </p>
          ),
        },
        {
          title: "1. Medical Disclaimer",
          content: (
            <p>
              All information, workout plans, dietary suggestions,
              fitness guidance and wellness recommendations provided
              by Beast Fit Global are intended for general fitness and
              educational purposes only.
              <br /><br />
              Our services are not a substitute for professional
              medical advice, medical diagnosis, medical treatment,
              physiotherapy or emergency healthcare. Beast Fit Global
              does not claim to diagnose, treat, cure or prevent any
              disease or medical condition.
              <br /><br />
              Clients with existing medical conditions, injuries,
              physical limitations or health concerns must consult a
              qualified healthcare professional before starting any
              exercise or dietary programme.
            </p>
          ),
        },
        {
          title: "2. Exercise and Physical Activity Risks",
          content: (
            <>
              <p>
                Participation in physical exercise and fitness
                activities involves inherent risks, including but not
                limited to muscle soreness, strains, sprains, joint
                injuries, falls, cardiovascular complications and
                other physical injuries.
              </p>
              <p>
                Clients voluntarily participate in fitness activities
                and are responsible for exercising within their
                individual physical capabilities. Clients must follow
                the instructions provided by their healthcare
                professionals and communicate any physical discomfort,
                pain, dizziness, breathing difficulties or unusual
                symptoms immediately.
              </p>
              <p>
                Exercise must be stopped immediately if any concerning
                symptoms occur. Medical assistance should be sought
                whenever necessary.
              </p>
            </>
          ),
        },
        {
          title: "3. Client Health Disclosure and Responsibility",
          content: (
            <p>
              Clients are responsible for providing accurate, complete
              and up-to-date information regarding their health,
              medical history, injuries, medications, physical
              limitations and other relevant health conditions before
              participating in any programme.
              <br /><br />
              Failure to disclose relevant health information,
              providing inaccurate information or concealing medical
              conditions may increase the risk of injury or other
              complications.
              <br /><br />
              Beast Fit Global and its coaches cannot make appropriate
              training adjustments based on information that has not
              been disclosed.
            </p>
          ),
        },
        {
          title: "4. Special Population Disclaimer",
          content: (
            <p>
              Individuals with diabetes, hypertension, thyroid
              disorders, PCOS/PCOD, obesity, cardiovascular conditions,
              pregnancy-related concerns, postnatal recovery
              requirements, disabilities or other medical conditions
              may require specialised medical supervision.
              <br /><br />
              Any fitness or dietary guidance provided to such
              individuals is general wellness support and must not be
              considered medical treatment or a replacement for
              individualised clinical care.
              <br /><br />
              Pregnant individuals, postpartum clients, minors and
              individuals with significant medical or physical
              limitations should participate only with appropriate
              healthcare clearance and supervision where necessary.
            </p>
          ),
        },
        {
          title: "5. Nutrition and Dietary Disclaimer",
          content: (
            <p>
              All nutritional information, meal suggestions, food
              recommendations and dietary plans are provided for
              general fitness and wellness purposes.
              <br /><br />
              Individual nutritional requirements vary according to
              age, body composition, lifestyle, health status and
              personal needs. Our recommendations are not a substitute
              for medical nutrition therapy or treatment prescribed by
              a qualified healthcare professional.
              <br /><br />
              Clients must consult an appropriate healthcare
              professional before making significant dietary changes,
              starting supplements or changing prescribed medication.
              <br /><br />
              Beast Fit Global does not advise clients to discontinue,
              reduce or replace any prescribed medication or medical
              treatment.
            </p>
          ),
        },
        {
          title: "6. No Guaranteed Fitness Results",
          content: (
            <p>
              Beast Fit Global does not guarantee specific results,
              including weight loss, fat reduction, muscle gain,
              strength improvement, body transformation, disease
              reversal, improved medical reports or any particular
              physical appearance within a specified period.
              <br /><br />
              Results vary from person to person depending on genetics,
              age, health conditions, consistency, lifestyle, nutrition,
              sleep, exercise history and individual commitment.
              <br /><br />
              Any testimonials, transformation photographs, success
              stories or fitness achievements shared through our
              platforms represent individual experiences and should not
              be interpreted as guaranteed or typical outcomes for
              every client.
            </p>
          ),
        },
        {
          title: "7. Online Training and Equipment Disclaimer",
          content: (
            <p>
              Online fitness coaching involves certain limitations
              because coaches may not always be physically present to
              observe or correct a client&apos;s movements.
              <br /><br />
              Clients are responsible for ensuring that their workout
              environment is safe, equipment is suitable and properly
              maintained, and sufficient space is available to perform
              exercises.
              <br /><br />
              Clients must follow exercise demonstrations and
              instructions carefully and must not attempt exercises
              beyond their current ability or without appropriate
              supervision.
              <br /><br />
              Beast Fit Global shall not be responsible for injuries
              arising from unsafe equipment, improper use of equipment,
              unsafe workout environments or deliberate disregard of
              professional instructions, except where liability cannot
              legally be excluded.
            </p>
          ),
        },
        {
          title: "8. Third-Party Products and External Services",
          content: (
            <p>
              Beast Fit Global may refer to or recommend third-party
              fitness equipment, food products, supplements,
              applications, platforms or other services for general
              convenience or educational purposes.
              <br /><br />
              Such references do not constitute a guarantee,
              certification or endorsement of their quality, safety,
              effectiveness or suitability.
              <br /><br />
              Clients are responsible for independently checking
              product information, ingredients, safety instructions and
              professional suitability before purchasing or using
              third-party products.
            </p>
          ),
        },
        {
          title: "9. Limitation of Liability",
          content: (
            <>
              <p>
                To the maximum extent permitted under applicable law,
                Beast Fit Global shall not be liable for losses,
                injuries, complications or damages arising from:
              </p>
              <ul>
                <li>
                  Failure to disclose relevant medical or physical
                  conditions.
                </li>
                <li>
                  Failure to follow reasonable coaching instructions
                  or safety guidance.
                </li>
                <li>
                  Misuse of workout equipment or improper exercise
                  execution.
                </li>
                <li>
                  Independent modifications to workout or dietary
                  recommendations.
                </li>
                <li>
                  Ignoring medical advice or continuing exercise
                  despite warning symptoms.
                </li>
                <li>
                  Circumstances beyond the reasonable control of the
                  company.
                </li>
              </ul>
              <p>
                Nothing in this Disclaimer shall exclude or restrict
                liability arising from fraud, wilful misconduct,
                negligence where liability cannot legally be excluded,
                deficiency in services or any statutory consumer rights
                that cannot be waived under applicable law.
              </p>
            </>
          ),
        },
        {
          title: "10. Information Accuracy and Professional Limitations",
          content: (
            <p>
              Although Beast Fit Global makes reasonable efforts to
              provide accurate and useful fitness information, we do
              not guarantee that all educational content, exercise
              demonstrations or general recommendations will be
              suitable for every individual or circumstance.
              <br /><br />
              Fitness information, scientific research and professional
              recommendations may change over time. Clients should seek
              qualified professional guidance whenever an individual
              medical or health-related decision is required.
            </p>
          ),
        },
        {
          title: "11. Acceptance and Acknowledgement",
          content: (
            <p>
              By participating in Beast Fit Global programmes or using
              our fitness and wellness resources, clients acknowledge
              that they have read and understood this Disclaimer and
              understand the general risks associated with physical
              exercise and wellness activities.
              <br /><br />
              Clients acknowledge their responsibility to seek
              appropriate medical clearance, provide accurate health
              information, follow safety instructions and make informed
              decisions regarding their personal health and physical
              activities.
              <br /><br />
              This Disclaimer shall be interpreted in accordance with
              the applicable laws of India. Any provision found
              unenforceable shall be limited to the extent necessary,
              without affecting the enforceability of the remaining
              provisions.
              <br /><br />
              Beast Fit Global reserves the right to update or modify
              this Disclaimer when reasonably necessary to reflect
              changes in services, professional practices or
              applicable legal requirements.
            </p>
          ),
        },
      ]}
    />
  );
}
