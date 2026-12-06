
import type { Metadata } from "next";
import { ArrowLeft, GraduationCap, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import AdmissionForm from "@/components/admissions/AdmissionForm";

export const metadata: Metadata = {
  title: "Admission Enquiry",
  description:
    "Submit an admission enquiry to R M Public Sr. Sec. School, Ballabgarh, Faridabad.",
};

export default function AdmissionsPage() {
  return (
    <main className="admission-page">
      <header className="admission-header">
        <div className="container admission-header-inner">
          <Link href="/" className="admission-brand">
            <img src="/logo.png" alt="R M Public School" />
            <span>
              <strong>R M PUBLIC</strong>
              <small>SR. SEC. SCHOOL</small>
            </span>
          </Link>

          <Link href="/" className="admission-back">
            <ArrowLeft size={16} />
            Back to website
          </Link>
        </div>
      </header>

      <section className="admission-hero">
        <div className="container">
          <span className="admission-eyebrow">
            <GraduationCap size={17} />
            ADMISSIONS
          </span>
          <h1>
            Begin a journey
            <br />
            of <span>possibilities.</span>
          </h1>
          <p>
            Share your details with us. Our school team can
            use your enquiry to assist you with admission information.
          </p>
        </div>
      </section>

      <section className="admission-form-section">
        <div className="container admission-layout">
          <div className="admission-form-main">
            <div className="form-heading">
              <span>ADMISSION ENQUIRY FORM</span>
              <h2>Student information</h2>
              <p>
                Please complete the required fields accurately.
                Fields marked with * are mandatory.
              </p>
            </div>

            <AdmissionForm />
          </div>

          <aside className="admission-sidebar">
            <div className="admission-sidebar-card">
              <span className="sidebar-kicker">NEED ASSISTANCE?</span>
              <h3>We are here to help.</h3>
              <p>
                Contact the school if you need assistance
                with your admission enquiry.
              </p>

              <a href="tel:+918076443227">
                <Phone size={17} />
                +91 80764 43227
              </a>

              <div className="sidebar-divider" />

              <div className="sidebar-address">
                <MapPin size={18} />
                <span>
                  33 Feet Road, Block D2, Sanjay Colony,
                  Sector 23, Ballabgarh, Faridabad,
                  Haryana 121005
                </span>
              </div>
            </div>

            <div className="admission-sidebar-note">
              <strong>Important information</strong>
              <p>
                Submitting this form is an admission enquiry,
                not confirmation of admission. The school
                will communicate the next steps separately.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <footer className="admission-footer">
        <div className="container">
          © 2026 R M Public Sr. Sec. School. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
