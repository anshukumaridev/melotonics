import {
  GraduationCap,
  BookOpen,
  Code2,
  Database,
  ShoppingCart,
  Users,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50 selection:bg-blue-500/30">
      <div className="container mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400 mb-6">
            <GraduationCap className="size-4" />
            IGNOU BCA — BCSP064 Project
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            About <span className="text-blue-500">Melotonics</span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            An e‑commerce platform for electronic components, developed as a
            final-year BCA project under the{" "}
            <span className="text-neutral-200 font-medium">
              Indira Gandhi National Open University (IGNOU)
            </span>{" "}
            curriculum.
          </p>
        </div>

        {/* About the Project */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold border-b border-neutral-800 pb-2 mb-6">
            About the Project
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-neutral-400 leading-relaxed text-sm">
                <span className="text-neutral-200 font-medium">Melotonics</span>{" "}
                is a full-stack e‑commerce web application that allows users to
                browse, search, and purchase electronic components such as
                resistors, capacitors, microcontrollers, and sensors. It features
                a modern storefront for customers and a comprehensive admin
                dashboard for inventory and order management.
              </p>
              <p className="text-neutral-400 leading-relaxed text-sm">
                This project has been developed as part of the{" "}
                <span className="text-neutral-200 font-medium">BCSP064</span>{" "}
                (BCA Project) course in the final semester of the Bachelor of
                Computer Applications (BCA) programme offered by IGNOU. The
                project demonstrates practical skills in modern web development,
                database design, authentication, and deployment.
              </p>
            </div>

            {/* Tech Stack highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col items-center text-center">
                <Code2 className="size-8 text-blue-400 mb-3" />
                <h4 className="font-semibold text-sm">Next.js & React</h4>
                <span className="text-xs text-neutral-500 mt-1">
                  Frontend Framework
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col items-center text-center">
                <Database className="size-8 text-emerald-400 mb-3" />
                <h4 className="font-semibold text-sm">PostgreSQL</h4>
                <span className="text-xs text-neutral-500 mt-1">
                  Database & Drizzle ORM
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col items-center text-center">
                <ShoppingCart className="size-8 text-purple-400 mb-3" />
                <h4 className="font-semibold text-sm">E-Commerce</h4>
                <span className="text-xs text-neutral-500 mt-1">
                  Cart, Checkout & Orders
                </span>
              </div>
              <div className="p-5 rounded-2xl bg-neutral-900/50 border border-neutral-800 flex flex-col items-center text-center">
                <Users className="size-8 text-indigo-400 mb-3" />
                <h4 className="font-semibold text-sm">Admin Portal</h4>
                <span className="text-xs text-neutral-500 mt-1">
                  Dashboard & Management
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Profiles Section */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold border-b border-neutral-800 pb-2 mb-8">
            Project Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Profile */}
            <div className="group rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 text-center transition-colors hover:border-blue-500/30">
              <div className="mx-auto mb-5 size-32 overflow-hidden rounded-full border-2 border-neutral-700 bg-neutral-800 flex items-center justify-center">
                {/* Replace src with your photo — e.g. "/student.jpg" */}
                <span className="text-4xl text-neutral-600 select-none">👤</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-400 mb-3">
                <BookOpen className="size-3" />
                Student
              </div>
              <h3 className="text-xl font-semibold mb-1">Your Name</h3>
              <p className="text-sm text-neutral-500 mb-4">
                Enrollment No: XXXXXXXXXX
              </p>
              <div className="space-y-2 text-sm text-neutral-400">
                <p>
                  <span className="text-neutral-300 font-medium">Programme:</span>{" "}
                  BCA (Bachelor of Computer Applications)
                </p>
                <p>
                  <span className="text-neutral-300 font-medium">Course:</span>{" "}
                  BCSP064 — BCA Project
                </p>
                <p>
                  <span className="text-neutral-300 font-medium">
                    Study Centre:
                  </span>{" "}
                  Your Study Centre Name & Code
                </p>
                <p>
                  <span className="text-neutral-300 font-medium">
                    Regional Centre:
                  </span>{" "}
                  Your Regional Centre
                </p>
              </div>
            </div>

            {/* Guide Profile */}
            <div className="group rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 text-center transition-colors hover:border-emerald-500/30">
              <div className="mx-auto mb-5 size-32 overflow-hidden rounded-full border-2 border-neutral-700">
                <Image
                  src="/guide.jpg"
                  alt="Project Guide"
                  width={128}
                  height={128}
                  className="size-full object-cover"
                  priority
                />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400 mb-3">
                <GraduationCap className="size-3" />
                Project Guide
              </div>
              <h3 className="text-xl font-semibold mb-1">Guide Name</h3>
              <p className="text-sm text-neutral-500 mb-4">
                Designation / Department
              </p>
              <div className="space-y-2 text-sm text-neutral-400">
                <p>
                  <span className="text-neutral-300 font-medium">
                    Study Centre:
                  </span>{" "}
                  Guide&apos;s Study Centre Name & Code
                </p>
                <p>
                  <span className="text-neutral-300 font-medium">
                    University:
                  </span>{" "}
                  Indira Gandhi National Open University
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="text-2xl font-semibold border-b border-neutral-800 pb-2 mb-6">
            Key Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "User registration & authentication",
              "Product browsing with category filters",
              "Product search & detailed product pages",
              "Shopping cart & checkout",
              "Order tracking & order history",
              "Admin dashboard for inventory",
              "Category & product management",
              "Order & review moderation",
              "Responsive design for all devices",
            ].map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-neutral-900/30 p-4"
              >
                <div className="mt-0.5 size-2 shrink-0 rounded-full bg-blue-500" />
                <span className="text-sm text-neutral-300">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Technologies Used */}
        <section>
          <h2 className="text-2xl font-semibold border-b border-neutral-800 pb-2 mb-6">
            Technologies Used
          </h2>
          <div className="overflow-hidden rounded-xl border border-neutral-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-800 bg-neutral-900/60">
                  <th className="px-6 py-3 text-left font-medium text-neutral-300">
                    Layer
                  </th>
                  <th className="px-6 py-3 text-left font-medium text-neutral-300">
                    Technology
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {[
                  ["Frontend", "Next.js, React, Tailwind CSS, shadcn/ui"],
                  ["Backend", "Next.js Server Actions & API Routes"],
                  ["Database", "PostgreSQL with Drizzle ORM"],
                  ["Authentication", "Better Auth"],
                  ["File Storage", "Uploadthing"],
                  ["Deployment", "Vercel"],
                  ["Language", "TypeScript"],
                ].map(([layer, tech]) => (
                  <tr
                    key={layer}
                    className="text-neutral-400 transition-colors hover:bg-neutral-900/40"
                  >
                    <td className="px-6 py-3 font-medium text-neutral-200">
                      {layer}
                    </td>
                    <td className="px-6 py-3">{tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer note */}
        <div className="mt-16 text-center text-xs text-neutral-600">
          This project is submitted in partial fulfilment of the requirements for
          the BCA degree at IGNOU.
        </div>
      </div>
    </div>
  );
}
