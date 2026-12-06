
"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

type FormValues = {
  studentFirstName: string;
  studentMiddleName: string;
  studentLastName: string;
  dateOfBirth: string;
  gender: string;
  classApplyingFor: string;
  academicYear: string;
  previousSchool: string;
  fatherName: string;
  motherName: string;
  guardianPhone: string;
  alternatePhone: string;
  guardianEmail: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  additionalMessage: string;
};

const initialValues: FormValues = {
  studentFirstName: "",
  studentMiddleName: "",
  studentLastName: "",
  dateOfBirth: "",
  gender: "",
  classApplyingFor: "",
  academicYear: "",
  previousSchool: "",
  fatherName: "",
  motherName: "",
  guardianPhone: "",
  alternatePhone: "",
  guardianEmail: "",
  address: "",
  city: "Ballabgarh",
  state: "Haryana",
  postalCode: "",
  additionalMessage: "",
};

type ApiResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
  application?: {
    applicationNumber: string;
    status: string;
    createdAt: string;
  };
};

export default function AdmissionForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState("");
  const submittingRef = useRef(false);

  function updateField(
    field: keyof FormValues,
    value: string
  ) {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  }

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (submittingRef.current) return;

  submittingRef.current = true;
  setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          gender: values.gender || undefined,
        }),
      });

      const data: ApiResponse = await response.json();

      if (!response.ok || !data.success) {
        const firstError = data.errors
          ? Object.values(data.errors).flat().find(Boolean)
          : undefined;

        setError(firstError || data.message || "Submission failed.");
        return;
      }

      setResult(data);
      setValues(initialValues);
    } catch {
      setError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
  submittingRef.current = false;
  setLoading(false);
}
  }

  if (result?.success && result.application) {
    return (
      <div className="admission-success">
        <div className="success-icon">
          <CheckCircle2 size={42} />
        </div>
        <span>ENQUIRY SUBMITTED</span>
        <h2>Thank you!</h2>
        <p>
          Your admission enquiry has been received successfully.
          Please keep your application number for future reference.
        </p>

        <div className="application-number">
          <small>YOUR APPLICATION NUMBER</small>
          <strong>{result.application.applicationNumber}</strong>
        </div>

        <p className="success-status">
          Current status: {result.application.status}
        </p>

        <button
          type="button"
          className="form-submit"
          onClick={() => setResult(null)}
        >
          Submit another enquiry <ArrowRight size={17} />
        </button>
      </div>
    );
  }

  return (
    <form className="admission-form" onSubmit={handleSubmit}>
      <div className="form-section-title">
        <span>01</span>
        <h3>Student details</h3>
      </div>

      <div className="form-grid">
        <Field label="First name *">
          <input
            required
            minLength={2}
            maxLength={100}
            value={values.studentFirstName}
            onChange={(e) =>
              updateField("studentFirstName", e.target.value)
            }
            autoComplete="given-name"
          />
        </Field>

        <Field label="Middle name">
          <input
            maxLength={100}
            value={values.studentMiddleName}
            onChange={(e) =>
              updateField("studentMiddleName", e.target.value)
            }
          />
        </Field>

        <Field label="Last name *">
          <input
            required
            minLength={1}
            maxLength={100}
            value={values.studentLastName}
            onChange={(e) =>
              updateField("studentLastName", e.target.value)
            }
            autoComplete="family-name"
          />
        </Field>

        <Field label="Date of birth *">
            <input
            type="date"
            required
            value={values.dateOfBirth}
            onChange={(e) =>
                updateField("dateOfBirth", e.target.value)
            }
            />
        </Field>

        <Field label="Gender">
          <select
            value={values.gender}
            onChange={(e) => updateField("gender", e.target.value)}
          >
            <option value="">Select gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
            <option value="PREFER_NOT_TO_SAY">
              Prefer not to say
            </option>
          </select>
        </Field>

        <Field label="Class applying for *">
          <select
            required
            value={values.classApplyingFor}
            onChange={(e) =>
              updateField("classApplyingFor", e.target.value)
            }
          >
            <option value="">Select class</option>
            {[
              "Nursery",
              "LKG",
              "UKG",
              "Class 1",
              "Class 2",
              "Class 3",
              "Class 4",
              "Class 5",
              "Class 6",
              "Class 7",
              "Class 8",
              "Class 9",
              "Class 10",
              "Class 11",
              "Class 12",
            ].map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Academic year *">
          <input
            required
            placeholder="e.g. 2026-27"
            maxLength={20}
            value={values.academicYear}
            onChange={(e) =>
              updateField("academicYear", e.target.value)
            }
          />
        </Field>

        <Field label="Previous school">
          <input
            maxLength={200}
            value={values.previousSchool}
            onChange={(e) =>
              updateField("previousSchool", e.target.value)
            }
          />
        </Field>
      </div>

      <div className="form-section-title">
        <span>02</span>
        <h3>Parent / Guardian details</h3>
      </div>

      <div className="form-grid">
        <Field label="Father's name *">
          <input
            required
            maxLength={150}
            value={values.fatherName}
            onChange={(e) =>
              updateField("fatherName", e.target.value)
            }
            autoComplete="off"
          />
        </Field>

        <Field label="Mother's name *">
          <input
            required
            maxLength={150}
            value={values.motherName}
            onChange={(e) =>
              updateField("motherName", e.target.value)
            }
          />
        </Field>

        <Field label="Primary phone number *">
          <input
            type="tel"
            required
            minLength={10}
            maxLength={20}
            value={values.guardianPhone}
            onChange={(e) =>
              updateField("guardianPhone", e.target.value)
            }
            autoComplete="tel"
          />
        </Field>

        <Field label="Alternate phone number">
          <input
            type="tel"
            maxLength={20}
            value={values.alternatePhone}
            onChange={(e) =>
              updateField("alternatePhone", e.target.value)
            }
          />
        </Field>

        <Field label="Email address">
          <input
            type="email"
            maxLength={255}
            value={values.guardianEmail}
            onChange={(e) =>
              updateField("guardianEmail", e.target.value)
            }
            autoComplete="email"
          />
        </Field>
      </div>

      <div className="form-section-title">
        <span>03</span>
        <h3>Address details</h3>
      </div>

      <div className="form-grid">
        <Field label="Complete address *" full>
          <textarea
            required
            rows={3}
            maxLength={2000}
            value={values.address}
            onChange={(e) =>
              updateField("address", e.target.value)
            }
          />
        </Field>

        <Field label="City *">
          <input
            required
            maxLength={100}
            value={values.city}
            onChange={(e) => updateField("city", e.target.value)}
          />
        </Field>

        <Field label="State *">
          <input
            required
            maxLength={100}
            value={values.state}
            onChange={(e) => updateField("state", e.target.value)}
          />
        </Field>

        <Field label="Postal code *">
          <input
            required
            minLength={5}
            maxLength={12}
            value={values.postalCode}
            onChange={(e) =>
              updateField("postalCode", e.target.value)
            }
            autoComplete="postal-code"
          />
        </Field>

        <Field label="Additional message" full>
          <textarea
            rows={4}
            maxLength={2000}
            placeholder="Any additional information you would like to share..."
            value={values.additionalMessage}
            onChange={(e) =>
              updateField("additionalMessage", e.target.value)
            }
          />
        </Field>
      </div>

      {error && (
        <div className="form-error" role="alert">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <p className="form-privacy">
        Please ensure that the information provided is accurate.
        Submission of this enquiry does not guarantee admission.
      </p>

      <button
        type="submit"
        className="form-submit"
        disabled={loading}
      >
        {loading ? (
          <>
            <LoaderCircle className="spin" size={18} />
            Submitting...
          </>
        ) : (
          <>
            Submit Admission Enquiry
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  children,
  full = false,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label className={`form-field ${full ? "form-field-full" : ""}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}
