"use client";

import { Building2, Radio, Truck, Shield, HandHeart, Cpu } from "lucide-react";

const partners = [
  {
    title: "Hospitals and Health Centers",
    description: "To receive emergency alerts and prepare for incoming patients.",
    icon: Building2,
  },
  {
    title: "Ambulance Services",
    description: "To enable faster dispatch and real-time location guidance.",
    icon: Truck,
  },
  {
    title: "Government Emergency Agencies",
    description: "To strengthen national disaster response coordination.",
    icon: Shield,
  },
  {
    title: "Telecommunication Providers",
    description: "To support reliable communication and notification systems.",
    icon: Radio,
  },
  {
    title: "NGOs and Humanitarian Organizations",
    description: "To help expand the platform’s reach and impact.",
    icon: HandHeart,
  },
  {
    title: "Technology and Data Partners",
    description: "To support AI systems, mapping technology, and infrastructure.",
    icon: Cpu,
  },
];

export default function PartnersSection() {
  return (
    <section id="partners" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-foreground text-3xl font-bold tracking-tight sm:text-4xl">
          Partners We Are Seeking
        </h2>
        <p className="text-muted-foreground mt-4 text-lg">
          Together, we can build a strong, nationwide emergency response network.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p) => {
          const Icon = p.icon;
          return (
            <div
              key={p.title}
              className="border-border/60 bg-card/40 hover:border-primary/40 rounded-2xl border p-6 transition-colors"
            >
              <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-xl">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
