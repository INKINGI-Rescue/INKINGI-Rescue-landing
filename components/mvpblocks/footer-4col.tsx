import { Github, Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const data = {
  youtubeLink: "https://www.youtube.com/@NgaziInitiative",
  instaLink: "https://www.instagram.com/ngazi_initiative/",
  githubLink: "https://www.github.com/ndizeyedavid/inkingi-rescue",
  contact: {
    email: "ngazi.initiative2@gmail.com",
    phone: "+250796140857",
    address: "Gasabo, Rwanda",
  },
  company: {
    name: "INKINGI Rescue",
    description:
      "INKINGI Rescue is a smart emergency response platform dedicated to reducing response times and saving lives through technology.",
    logo: "/images/logo.png",
  },
};

const socialLinks = [
  { icon: Youtube, label: "YouTube", href: data.youtubeLink },
  { icon: Instagram, label: "Instagram", href: data.instaLink },
  { icon: Github, label: "GitHub", href: data.githubLink },
];

const quickLinks = [
  { text: "Home", href: "#home" },
  { text: "About", href: "#about" },
  { text: "Benefits", href: "#benefits" },
  { text: "Unique Features", href: "#unique-features" },
  { text: "Waitlist", href: "#waitlist" },
];

const contactInfo = [
  { icon: Mail, text: data.contact.email },
  { icon: Phone, text: data.contact.phone },
  { icon: MapPin, text: data.contact.address, isAddress: true },
];

export default function FooterSection() {
  return (
    <footer className="bg-secondary dark:bg-secondary/20 mt-16 w-full place-self-end rounded-t-xl">
      <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <div className="text-primary flex justify-center gap-2 sm:justify-start">
              <img
                src={data.company.logo || "/placeholder.svg"}
                alt="logo"
                className="h-8 w-8 contain object-contain rounded-full"
              />
              <span className="text-2xl font-semibold">
                {data.company.name}
              </span>
            </div>

            <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
              {data.company.description}
            </p>

            <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Link
                    prefetch={false}
                    href={href}
                    className="text-primary hover:text-primary/80 transition"
                  >
                    <span className="sr-only">{label}</span>
                    <Icon className="size-6" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:col-span-2">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Quick Links</p>
              <ul className="mt-8 space-y-4 text-sm">
                {quickLinks.map(({ text, href }) => (
                  <li key={text}>
                    <Link
                      prefetch={false}
                      className="text-secondary-foreground/70 hover:text-primary transition"
                      href={href}
                    >
                      {text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-lg font-medium">Contact Us</p>
              <ul className="mt-8 space-y-4 text-sm">
                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                  <li key={text}>
                    <a
                      className="flex items-center justify-center gap-1.5 sm:justify-start"
                      href={
                        isAddress
                          ? "#"
                          : text === data.contact.email
                            ? `mailto:${data.contact.email}`
                            : text === data.contact.phone
                              ? `tel:${data.contact.phone}`
                              : "#"
                      }
                    >
                      <Icon className="text-primary size-5 shrink-0 shadow-sm" />
                      {isAddress ? (
                        <address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition">
                          {text}
                        </address>
                      ) : (
                        <span className="text-secondary-foreground/70 flex-1 transition">
                          {text}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-6">
          <div className="text-center sm:flex sm:justify-between sm:text-left">
            <p className="text-sm">
              <span className="block sm:inline">All rights reserved.</span>
            </p>

            <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
              &copy; 2025 {data.company.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
