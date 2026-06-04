import { useState } from "react";
import SuccessMessage from "./SuccessMessage";
import SubmittedDetails from "./SubmittedDetails";

function RegistrationForm() {

  const [formData, setFormData] = useState({
        fullName: "",
        studentId: "",
        email: "",
        password: "",
        confirmPassword: "",
        contactNumber: "",
        academicYear: "",
        participationMode: "",
        dateOfBirth: "",
        gender: "",
        studentImage: null,
        comments: "",
        agreement: false
      });

  const resetForm = () => {
      setFormData({
        fullName: "",
        studentId: "",
        email: "",
        password: "",
        confirmPassword: "",
        contactNumber: "",
        academicYear: "",
        participationMode: "",
        dateOfBirth: "",
        gender: "",
        studentImage: null,
        comments: "",
        agreement: false
      });

      setErrors({});

      setSuccessMessage("");

      setSubmittedData(null);

    };

  const [errors, setErrors] = useState({});

  const [successMessage, setSuccessMessage] = useState("");

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  const updatedValue =
      type === "checkbox"
        ? checked
        : value;

    setFormData({
      ...formData,
      [name]: updatedValue
    });

    if (errors[name]) {

      setErrors({
        ...errors,
        [name]: ""
      });

    }
  };

  const handleFileChange = (e) => {
      setFormData({
        ...formData,
        studentImage: e.target.files[0]
      });

    };

  const validateForm = () => {
      let newErrors = {};

      /* Full Name */

      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required.";
      } else if (!/^[A-Za-z ]+$/.test(formData.fullName)) {
        newErrors.fullName =
          "Full name can contain only letters and spaces.";
      } else if (formData.fullName.length < 3) {
        newErrors.fullName =
          "Full name must contain at least 3 characters.";
      }

      /* Student ID */

      if (!formData.studentId.trim()) {
        newErrors.studentId = "Student ID is required.";
      } else if (
        !/^[A-Za-z]{2,3}[0-9]{7}$/.test(formData.studentId)
      ) {
        newErrors.studentId =
          "Student ID format is invalid.";
      }

      /* Email */

      if (!formData.email.trim()) {
        newErrors.email = "Email is required.";
      } else if (
        !/^[^\s@]+@gmail\.com$/.test(formData.email)
      ) {
        newErrors.email =
          "Email must belong to gmail.com.";
      }

      /* Password */

      if (!formData.password) {

        newErrors.password =
          "Password is required.";

      } else if (
        formData.password.length == 8||
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
          .test(formData.password)
      ) {

        newErrors.password =
          "Password must contain uppercase, lowercase, number, below eight letters and special character.";

      }

      /* Confirm Password */

      if (
        formData.confirmPassword !== formData.password
      ) {

        newErrors.confirmPassword =
          "Passwords do not match.";

      }

      /* Contact Number */

      if (
        !/^[0-9]{10}$/.test(formData.contactNumber)
      ) {

        newErrors.contactNumber =
          "Contact number must contain exactly 10 digits.";

      }

      /* Academic Year */

      if (!formData.academicYear) {

        newErrors.academicYear =
          "Please select an academic year.";

      }

      /* Participation Mode */

      if (!formData.participationMode) {

        newErrors.participationMode =
          "Please select a participation mode.";

      }

      /* Date of Birth */

      if (!formData.dateOfBirth) {

        newErrors.dateOfBirth =
          "Date of birth is required.";

      } else {

        const dob = new Date(formData.dateOfBirth);

        const today = new Date();

        let age =
          today.getFullYear() -
          dob.getFullYear();

        if (age <= 21) {

          newErrors.dateOfBirth =
            "Student must be older than or equal to 16 years.";

        }
      }

      /* Gender */

      if (!formData.gender) {

        newErrors.gender =
          "Please select a gender.";

      }

      /* Comments */

      if (formData.comments.length > 20) {

        newErrors.comments =
          "Comments cannot exceed 20 characters.";

      }

      /* Agreement */

      if (!formData.agreement) {

        newErrors.agreement =
          "You must agree before submitting.";

      }

      /* File Validation */

      if (formData.studentImage) {

        const allowedTypes = [
          "image/jpg", 
        ];

        if (
          !allowedTypes.includes(
            formData.studentImage.type
          )
        ) {

          newErrors.studentImage =
            "Only JPG images are allowed.";

        }

        if (
          formData.studentImage.size >
          2 * 1024 * 1024
        ) {

          newErrors.studentImage =
            "Image size must be less than 2MB.";

        }
      }

      setErrors(newErrors);

      return Object.keys(newErrors).length === 0;
    };

  const handleSubmit = (e) => {

    e.preventDefault();

    const isValid = validateForm();

      if (isValid) {
          setSuccessMessage(
            "Student event registration submitted successfully!"
          );
             setSubmittedData(formData);
        }
        };

  return (
    
    <div className="form-container">

      <h2>Student Event Registration</h2>

      {
          successMessage &&
          <SuccessMessage
            message={successMessage}
          />
      }

      <form onSubmit={handleSubmit}>

        {/* Full Name */}

        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={
              errors.fullName ? "error-input" : ""
            }
          />

          {
            errors.fullName &&
            <p className="error">
              {errors.fullName}
            </p>
          }
        </div>

        {/* Student ID */}

        <div className="form-group">
          <label>Student ID</label>
                <input
                  type="text"
                  name="studentId"
                  placeholder="IT2023001"
                  value={formData.studentId}
                  onChange={handleChange}
                  className={errors.studentId ? "error-input" : ""}
                />

                {errors.studentId && (
                  <p className="error">
                    {errors.studentId}
                  </p>
                )}
        </div>

        {/* Email */}

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error-input" : ""}
          />

          {errors.email && (
            <p className="error">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}

        <div className="form-group">
          <label>Password</label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "error-input" : ""}
          />

          {errors.password && (
            <p className="error">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}

       <div className="form-group">
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={
                errors.confirmPassword ? "error-input" : ""
              }
            />

            {errors.confirmPassword && (
              <p className="error">
                {errors.confirmPassword}
              </p>
            )}
          </div>

        {/* Contact Number */}

        <div className="form-group">
          <label>Contact Number</label>

          <input
            type="text"
            name="contactNumber"
            placeholder="0771234567"
            value={formData.contactNumber}
            onChange={handleChange}
            className={
              errors.contactNumber ? "error-input" : ""
            }
          />

          <p className="counter">
            {formData.contactNumber.length} / 10 digits
          </p>

          {errors.contactNumber && (
            <p className="error">
              {errors.contactNumber}
            </p>
          )}
        </div>

        {/* Academic Year */}

        <div className="form-group">
          <label>Academic Year</label>

          <select
            name="academicYear"
            value={formData.academicYear}
            onChange={handleChange}
          >
            <option value="">
              Select Academic Year
            </option>

            <option value="Year 1">
              Year 1
            </option>

            <option value="Year 2">
              Year 2
            </option>

            <option value="Year 3">
              Year 3
            </option>

            <option value="Year 4">
              Year 4
            </option>

          </select>
        </div>

        {/* Participation Mode */}

        <div className="form-group">

          <label>Participation Mode</label>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                name="participationMode"
                value="Online"
                checked={
                  formData.participationMode === "Online"
                }
                onChange={handleChange}
              />
              Online
            </label>

            <label>
              <input
                type="radio"
                name="participationMode"
                value="Physical"
                checked={
                  formData.participationMode === "Physical"
                }
                onChange={handleChange}
              />
              Physical
            </label>

          </div>

        </div>

        {/* Date of Birth */}

        <div className="form-group">
          <label>Date of Birth</label>

          <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className={
                errors.dateOfBirth ? "error-input" : ""
              }
            />

            {errors.dateOfBirth && (
              <p className="error">
                {errors.dateOfBirth}
              </p>
            )}
        </div>

        {/* Gender */}

        <div className="form-group">

          <label>Gender</label>

          <div className="radio-group">

            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={formData.gender === "Male"}
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={formData.gender === "Female"}
                onChange={handleChange}
              />
              Female
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={formData.gender === "Other"}
                onChange={handleChange}
              />
              Other
            </label>

          </div>

        </div>

        {/* File Upload */}

        <div className="form-group">

          <label>
            Upload Student ID Image (Optional)
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />

        </div>

        {/* Comments */}

        <div className="form-group">

          <label>
            Special Requirements / Comments
          </label>

          <textarea
            name="comments"
            rows="4"
            value={formData.comments}
            onChange={handleChange}
          />

          <p className="counter">
            {formData.comments.length} / 200 characters
          </p>

        </div>

        {/* Agreement */}

       <div className="form-group">

        <label className="checkbox-label">

            <input
            type="checkbox"
            name="agreement"
            checked={formData.agreement}
            onChange={handleChange}
            />

            <span>
            I agree to the terms and conditions
            </span>

        </label>

        </div>

        {/* Buttons */}

        <div className="button-group">

          <button type="submit">
            Submit
          </button>

          <button
          type="button"
          onClick={resetForm}
        >
          Reset
        </button>

        </div>

      </form>

      {
        submittedData &&
        <SubmittedDetails
          data={submittedData}
        />
      }

      {/* Debug Section */}

      <div className="debug-box">
        <h3>Current State</h3>

        <pre>
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>

    </div>
  );
}



export default RegistrationForm;