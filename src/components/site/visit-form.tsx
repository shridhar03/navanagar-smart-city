import { useEffect, useState, type FormEvent } from "react";


type Errors = Partial<Record<"name" | "phone" | "email" | "visitDate", string>>;

function validate(form: FormData, minDate: string): Errors {
  const errors: Errors = {};
  const name = String(form.get("name") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const visitDate = String(form.get("visitDate") ?? "");
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!/^[0-9+()\s-]{7,20}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (!visitDate) errors.visitDate = "Please choose a date.";
  else if (minDate && visitDate < minDate) errors.visitDate = "Please choose a date from today onwards.";
  return errors;
}

export function VisitForm({ unit, onUnitChange }: { unit: string; onUnitChange: (v: string) => void }) {
  const [minDate, setMinDate] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const d = new Date();
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    setMinDate(local);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const found = validate(form, minDate);
    setErrors(found);
    if (Object.keys(found).length) return;
    // This GitHub Pages version has no server, so requests are not sent anywhere.
    const name = String(form.get("name")).trim().split(" ")[0];
    setStatus("done");
    setMessage(
      `Thanks, ${name}. This version of the site cannot send booking requests yet, so nothing was submitted.`,
    );
    formEl.reset();
    onUnitChange("");
  }

  return (
    <section className="nv-visit" id="visit" aria-labelledby="visit-title">
      <div className="nv-visit__media">
        <img
          src="assets/img/podium-park.webp"
          alt="Evening in the podium park between the towers"
          loading="lazy"
          width={1200}
          height={904}
        />
      </div>
      <div className="nv-visit__body">
        <h2 id="visit-title" className="nv-h2">Book a visit</h2>
        <p className="nv-lede">Sample homes are open daily. Walk the park, ride up a tower and stand in the home you picked. Visits take about an hour.</p>

        <form className="nv-form" onSubmit={onSubmit} noValidate>
          <div className="nv-field">
            <label htmlFor="v-name">Full name</label>
            <input id="v-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="v-name-err" />
            <p id="v-name-err" className="nv-field__err">{errors.name}</p>
          </div>
          <div className="nv-form__row">
            <div className="nv-field">
              <label htmlFor="v-phone">Phone</label>
              <input id="v-phone" name="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="v-phone-err" />
              <p id="v-phone-err" className="nv-field__err">{errors.phone}</p>
            </div>
            <div className="nv-field">
              <label htmlFor="v-email">Email</label>
              <input id="v-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="v-email-err" />
              <p id="v-email-err" className="nv-field__err">{errors.email}</p>
            </div>
          </div>
          <div className="nv-form__row">
            <div className="nv-field">
              <label htmlFor="v-date">Preferred date</label>
              <input id="v-date" name="visitDate" type="date" min={minDate || undefined} aria-invalid={!!errors.visitDate} aria-describedby="v-date-err" />
              <p id="v-date-err" className="nv-field__err">{errors.visitDate}</p>
            </div>
            <div className="nv-field">
              <label htmlFor="v-unit">Home (optional)</label>
              <input id="v-unit" name="unit" value={unit} onChange={(e) => onUnitChange(e.target.value.toUpperCase().slice(0, 12))} />
              <p className="nv-field__hint">Filled in when you pick a home above.</p>
            </div>
          </div>
          <div className="nv-field">
            <label htmlFor="v-note">Anything we should know? (optional)</label>
            <textarea id="v-note" name="note" rows={3} maxLength={500} />
          </div>
          <button className="nv-cta-send" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send request"}
          </button>
          <p className="nv-form__msg" data-state={status} role="status">
            {status === "done" || status === "error" ? message : ""}
          </p>
        </form>
      </div>
    </section>
  );
}
