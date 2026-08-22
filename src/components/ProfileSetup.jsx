import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { saveProfile } from "../services/teamService";
import { Button, Header } from "./UI";
const steps = ["Basic Info", "Skills & Roles", "Availability", "Preferences"];
export default function ProfileSetup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    college: "",
    year: "",
    branch: "",
    experience: "",
    preferredRole: "",
  });
  const update = (key) => (e) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));
  const next = async () => {
    if (
      !form.name.trim() ||
      !form.college.trim() ||
      !form.year ||
      !form.branch.trim() ||
      !form.preferredRole.trim() ||
      !role
    ) {
      setError("Complete all required profile fields before continuing.");
      return;
    }
    try {
      setSaving(true);
      setError("");
      const result = await saveProfile({
        college: form.college.trim(),
        year: Number(form.year),
        branch: form.branch.trim(),
        skills: [
          { name: "Node.js", level: role.toLowerCase() },
          { name: "MongoDB", level: role.toLowerCase() },
          { name: "React", level: role.toLowerCase() },
        ],
        preferredRoles: form.preferredRole
          .toLowerCase()
          .split("/")
          .map((x) => x.trim())
          .filter(Boolean),
        availability: {
          days: ["monday", "tuesday", "wednesday", "thursday", "friday"],
          startTime: "18:00",
          endTime: "23:00",
        },
        workingStyle: "collaborative",
        interests: [],
        experience: form.experience.trim(),
      });
      if (!result?.profile?.userId)
        throw new Error("Profile save could not be confirmed by the backend.");
      navigate("/choose-path");
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="screen">
      <Header
        steps={steps.map((name, index) => ({ name, current: index === 0 }))}
      />
      <main className="content">
        <h1>Create your profile</h1>
        <p className="intro">
          These details help TeamForge identify the role you can contribute and
          the teams that complement it.
        </p>
        <section className="profile-card">
          <div className="profile-columns">
            <section>
              <h2>About you</h2>
              <Field
                label="Full Name"
                value={form.name}
                onChange={update("name")}
              />
              <Field
                label="College / Organization"
                value={form.college}
                onChange={update("college")}
              />
              <div className="two">
                <Field
                  label="Year"
                  value={form.year}
                  onChange={update("year")}
                />
                <Field
                  label="Branch"
                  value={form.branch}
                  onChange={update("branch")}
                />
              </div>
              <Field
                label="Bio"
                textarea
                value={form.experience}
                onChange={update("experience")}
              />
            </section>
            <section className="matching-preferences">
              <p className="section-kicker">Matching preferences</p>
              <h2>How you contribute</h2>
              <p className="section-helper">
                Your role and experience help us build balanced teams rather
                than duplicate skills.
              </p>
              <Field
                label="Preferred Role"
                value={form.preferredRole}
                onChange={update("preferredRole")}
              />
              <span className="form-label">Experience Level</span>
              <div className="choices">
                {["Beginner", "Intermediate", "Advanced", "Expert"].map(
                  (item) => (
                    <button
                      type="button"
                      onClick={() => setRole(item)}
                      className={role === item ? "chosen" : ""}
                      key={item}
                    >
                      {role === item && <Check size={12} />} {item}
                    </button>
                  ),
                )}
              </div>
            </section>
          </div>
          {error && <p role="alert">{error}</p>}
          <footer>
            <Button secondary to="/">
              Back
            </Button>
            <Button type="button" onClick={next} disabled={saving}>
              {saving ? "Saving profile…" : "Next: Choose Path"}
            </Button>
          </footer>
        </section>
      </main>
    </div>
  );
}
function Field({ label, value, onChange, textarea }) {
  return (
    <label className="field">
      {label}
      {textarea ? (
        <textarea value={value} onChange={onChange} />
      ) : (
        <input value={value} onChange={onChange} />
      )}
    </label>
  );
}
