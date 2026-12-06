
import type { Metadata } from "next";
import { getCurrentAdmin } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  Images,
  Newspaper,
  MessageSquare,
  Settings,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admin Dashboard | R M Public Sr. Sec. School",
  robots: { index: false, follow: false },
};

const sections = [
  {
    title: "Admission Enquiries",
    description: "View and manage student registration enquiries.",
    icon: GraduationCap,
    href: "/admin/admissions",
  },
  {
    title: "Gallery & Activities",
    description: "Share photographs of school activities and events.",
    icon: Images,
    href: "/admin/gallery",
  },
  {
    title: "News & Announcements",
    description: "Publish school news and important announcements.",
    icon: Newspaper,
    href: "/admin/news",
  },
  {
    title: "Messages & Suggestions",
    description: "Review messages received from parents.",
    icon: MessageSquare,
    href: "/admin/messages",
  },
];

export default async function AdminDashboardPage() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <main className="admin-dashboard-page">
      <header className="admin-dashboard-header">
        <a href="/admin/dashboard" className="admin-dashboard-brand">
          <ShieldCheck size={27} />
          <span>
            <strong>R M PUBLIC</strong>
            <small>School Administration</small>
          </span>
        </a>

        <div className="admin-dashboard-user">
          <div>
            <strong>{admin.name}</strong>
            <small>{admin.role.replaceAll("_", " ")}</small>
          </div>
          <form action="/api/admin/logout" method="POST">
            <button className="admin-logout-button" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="admin-dashboard-content">
        <div className="admin-dashboard-welcome">
          <div>
            <span className="admin-dashboard-eyebrow">
              <LayoutDashboard size={15} /> ADMINISTRATION
            </span>
            <h1>Dashboard</h1>
            <p>Welcome back, {admin.name}. Manage your school website here.</p>
          </div>
          <span className="admin-dashboard-role">
            <ShieldCheck size={15} /> {admin.role.replaceAll("_", " ")}
          </span>
        </div>

        <div className="admin-dashboard-section-heading">
          <h2>Website Management</h2>
          <p>Choose a section to manage school information.</p>
        </div>

        <div className="admin-dashboard-grid">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <a
                href={section.href}
                className="admin-dashboard-card"
                key={section.title}
              >
                <div className="admin-dashboard-card-icon">
                  <Icon size={23} />
                </div>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span className="admin-dashboard-card-link">
                  Open section <span aria-hidden="true">→</span>
                </span>
              </a>
            );
          })}
        </div>

        <div className="admin-dashboard-notice">
          <ShieldCheck size={19} />
          <p>
            You are signed in to the private school administration area.
            Keep your login credentials confidential.
          </p>
        </div>
      </div>
    </main>
  );
}
