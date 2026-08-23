import { useState } from "react";
import { isSupabaseConfigured, supabase } from "./supabaseClient";

const locations = ["Brooklyn", "Bronx", "Manhattan", "Queens", "Staten Island", "New Jersey", "Connecticut", "Pennsylvania", "Other"];
const involvementOptions = ["Community events", "Cultural events", "Youth programs", "Professional/networking events", "Volunteering", "GUWA leadership/committees", "Community service", "Other"];

const initialFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  location: "",
  otherLocation: "",
  ghanaConnection: "",
  existingMemberStatus: "",
  involvementInterests: [],
  otherInvolvement: "",
  usesWhatsapp: "",
  whatsappNumber: "",
  wantsWhatsappGroup: false,
  wantsEmailUpdates: false
};

const cleanText = (value) => value.trim().replace(/\s+/g, " ");

function validateForm(formData) {
  const errors = {};
  if (!cleanText(formData.firstName)) errors.firstName = "Enter your first name.";
  if (!cleanText(formData.lastName)) errors.lastName = "Enter your last name.";
  if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) errors.email = "Enter a valid email address.";
  if (!formData.location) errors.location = "Select where you are based.";
  if (formData.location === "Other" && !cleanText(formData.otherLocation)) errors.otherLocation = "Enter your location.";
  if (formData.phone && !/^[+\d().\-\s]{7,25}$/.test(formData.phone.trim())) errors.phone = "Enter a valid phone number.";
  if (formData.involvementInterests.includes("Other") && !cleanText(formData.otherInvolvement)) errors.otherInvolvement = "Tell us how you would like to be involved.";
  if (formData.whatsappNumber && !/^[+\d().\-\s]{7,25}$/.test(formData.whatsappNumber.trim())) errors.whatsappNumber = "Enter a valid WhatsApp number.";
  return errors;
}

export default function JoinPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle");

  const updateField = (event) => {
    const { name, value, checked, type } = event.target;
    setFormData((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (submitStatus !== "idle") setSubmitStatus("idle");
  };

  const toggleInterest = (interest) => {
    setFormData((current) => ({
      ...current,
      involvementInterests: current.involvementInterests.includes(interest)
        ? current.involvementInterests.filter((item) => item !== interest)
        : [...current.involvementInterests, interest]
    }));
    if (submitStatus !== "idle") setSubmitStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      setSubmitStatus("validation-error");
      document.querySelector(".field-error")?.closest(".form-field")?.querySelector("input, select")?.focus();
      return;
    }

    if (!isSupabaseConfigured) {
      setSubmitStatus("configuration-error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    const member = {
      first_name: cleanText(formData.firstName),
      last_name: cleanText(formData.lastName),
      email: formData.email.trim().toLowerCase(),
      phone: cleanText(formData.phone) || null,
      location: formData.location,
      other_location: formData.location === "Other" ? cleanText(formData.otherLocation) : null,
      ghana_connection: cleanText(formData.ghanaConnection) || null,
      existing_member_status: formData.existingMemberStatus || null,
      involvement_interests: formData.involvementInterests,
      other_involvement: formData.involvementInterests.includes("Other") ? cleanText(formData.otherInvolvement) : null,
      uses_whatsapp: formData.usesWhatsapp === "Yes" ? true : formData.usesWhatsapp === "No" ? false : null,
      whatsapp_number: formData.usesWhatsapp === "Yes" ? cleanText(formData.whatsappNumber) || null : null,
      wants_whatsapp_group: formData.usesWhatsapp === "Yes" && formData.wantsWhatsappGroup,
      wants_email_updates: formData.wantsEmailUpdates
    };

    const { error } = await supabase.from("members").insert(member);
    setIsSubmitting(false);

    if (error) {
      setSubmitStatus("submission-error");
      return;
    }

    setFormData(initialFormData);
    setErrors({});
    setSubmitStatus("success");
  };

  return (
    <>
      <section className="join-intro" aria-labelledby="join-title">
        <p className="eyebrow">Become a Member</p>
        <h1 id="join-title">Find community. Share culture. Stay connected.</h1>
        <p>Join GUWA to connect with the Upper West Ghanaian community, take part in cultural and professional events, support youth initiatives, and serve our community together.</p>
        <ul>
          <li>Community and cultural events</li>
          <li>Professional connections</li>
          <li>Volunteering and youth initiatives</li>
        </ul>
      </section>

      <section className="section join-form-section" aria-labelledby="membership-form-title">
        <div className="form-heading">
          <p className="eyebrow dark">Membership Form</p>
          <h2 id="membership-form-title">Tell us a little about you</h2>
          <p>Fields marked with <span aria-hidden="true">*</span> are required.</p>
        </div>

        <form className="join-form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Personal information</legend>
            <div className="form-grid">
              <FormField label="First Name" name="firstName" required error={errors.firstName} value={formData.firstName} onChange={updateField} autoComplete="given-name" />
              <FormField label="Last Name" name="lastName" required error={errors.lastName} value={formData.lastName} onChange={updateField} autoComplete="family-name" />
              <FormField label="Email Address" name="email" type="email" required error={errors.email} value={formData.email} onChange={updateField} autoComplete="email" />
              <FormField label="Phone Number" name="phone" type="tel" error={errors.phone} value={formData.phone} onChange={updateField} autoComplete="tel" />
              <div className="form-field full-width">
                <label htmlFor="location">Where are you based? <span aria-hidden="true">*</span></label>
                <select id="location" name="location" required value={formData.location} onChange={updateField} aria-invalid={Boolean(errors.location)} aria-describedby={errors.location ? "location-error" : undefined}>
                  <option value="">Select a location</option>
                  {locations.map((location) => <option key={location} value={location}>{location}</option>)}
                </select>
                {errors.location && <span className="field-error" id="location-error">{errors.location}</span>}
              </div>
              {formData.location === "Other" && <FormField label="Your location" name="otherLocation" required error={errors.otherLocation} value={formData.otherLocation} onChange={updateField} />}
            </div>
          </fieldset>

          <fieldset>
            <legend>Connection to Upper West Ghana</legend>
            <div className="form-grid">
              <FormField label="What town/district in Ghana are you or your family connected to?" name="ghanaConnection" value={formData.ghanaConnection} onChange={updateField} />
              <div className="form-field">
                <label htmlFor="existingMemberStatus">Are you already a GUWA member?</label>
                <select id="existingMemberStatus" name="existingMemberStatus" value={formData.existingMemberStatus} onChange={updateField}>
                  <option value="">Select an answer</option>
                  <option>Yes</option><option>No</option><option>Not sure</option>
                </select>
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>GUWA involvement</legend>
            <p className="field-help">How would you like to be involved with GUWA? Select all that apply.</p>
            <div className="checkbox-grid">
              {involvementOptions.map((interest) => (
                <label className="choice-card" key={interest}>
                  <input type="checkbox" checked={formData.involvementInterests.includes(interest)} onChange={() => toggleInterest(interest)} />
                  <span>{interest}</span>
                </label>
              ))}
            </div>
            {formData.involvementInterests.includes("Other") && <FormField label="Other involvement" name="otherInvolvement" required error={errors.otherInvolvement} value={formData.otherInvolvement} onChange={updateField} />}
          </fieldset>

          <fieldset className="whatsapp-fieldset">
            <legend>Connect through WhatsApp</legend>
            <p className="field-help">WhatsApp is our primary community space. Join to connect with members, hear about upcoming events, and stay involved with GUWA.</p>
            <div className="form-field">
              <span className="field-label">Do you use WhatsApp?</span>
              <div className="radio-row">
                {['Yes', 'No'].map((answer) => (
                  <label key={answer}><input type="radio" name="usesWhatsapp" value={answer} checked={formData.usesWhatsapp === answer} onChange={updateField} /> {answer}</label>
                ))}
              </div>
            </div>
            {formData.usesWhatsapp === "Yes" && (
              <div className="conditional-fields">
                <FormField label="WhatsApp number (if different from above)" name="whatsappNumber" type="tel" error={errors.whatsappNumber} value={formData.whatsappNumber} onChange={updateField} autoComplete="tel" />
                <label className="check-line"><input type="checkbox" name="wantsWhatsappGroup" checked={formData.wantsWhatsappGroup} onChange={updateField} /> Add me to the GUWA community WhatsApp group.</label>
              </div>
            )}
          </fieldset>

          <label className="check-line email-updates"><input type="checkbox" name="wantsEmailUpdates" checked={formData.wantsEmailUpdates} onChange={updateField} /> Send me GUWA news and event updates by email.</label>

          {submitStatus === "validation-error" && <p className="form-message error" role="alert">Please correct the highlighted fields and try again.</p>}
          {submitStatus === "configuration-error" && <p className="form-message error" role="alert">Membership submissions are not configured yet. Please contact GUWA directly.</p>}
          {submitStatus === "submission-error" && <p className="form-message error" role="alert">We couldn&apos;t submit your form. Please try again in a moment.</p>}
          {submitStatus === "success" && <p className="form-message success" role="status">Thank you for joining GUWA! We&apos;ll be in touch soon.</p>}

          <button className="button primary submit-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Joining…" : "Join GUWA"}
          </button>
        </form>
      </section>
    </>
  );
}

function FormField({ label, name, type = "text", required = false, error, ...inputProps }) {
  const errorId = `${name}-error`;
  return (
    <div className="form-field">
      <label htmlFor={name}>{label} {required && <span aria-hidden="true">*</span>}</label>
      <input id={name} name={name} type={type} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} {...inputProps} />
      {error && <span className="field-error" id={errorId}>{error}</span>}
    </div>
  );
}
