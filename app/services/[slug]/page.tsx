import { redirect } from "next/navigation";
import { WELLNESS_SERVICES } from "@/components/service/services-data";

export function generateStaticParams() {
  return WELLNESS_SERVICES.map((service) => ({
    slug: service.id,
  }));
}

export default function ServiceDetailsPage() {
  redirect("/services");
}