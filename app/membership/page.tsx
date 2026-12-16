import { pageMetadata } from "@/lib/seo";
import MembershipClient from "./membership-client";

export const metadata = pageMetadata("Online Fitness Coaching Membership Plans", "Compare Beast Fit Global fitness coaching memberships, including workout guidance, live and recorded sessions, dietitian support and progress reports.", "/membership");

export default function MembershipPage() {
  return <main><MembershipClient /></main>;
}
