import { useState } from "react";
import "./App.css";

export default function App() {
  const [jsonText, setJsonText] = useState("");
  const [formData, setFormData] = useState([]);
  const [errors, setErrors] = useState({}); 
  const [schemaErrors, setSchemaErrors] = useState([]);

  const validateValue = (key, value) => {
    if (typeof value === "string") {
      if (key.toLowerCase().includes("email")) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Invalid email format";
        return "";
      }
      if (value.length < 3) return "Minimum length should be 3";
    }

    if (typeof value === "number") {
      if (key.toLowerCase().includes("age")) {
        if (value < 0 || value > 120) return "Age must be between 0 and 120";
        return "";
      }
      if (key.toLowerCase().includes("id")) {
        if (value < 1) return "ID must be a positive integer";
        return "";
      }
      if ((key.toLowerCase().includes("number") || key.toLowerCase().includes("phone")) && String(value).length !== 10) return "Number must be 10 digits";
    }

    return "";
  };

  const generateForm = () => {
    try {
      const parsed = JSON.parse(jsonText);

      if (!Array.isArray(parsed)) {
        setSchemaErrors(["JSON must be an array of objects"]);
        return;
      }

      const allErrors = [];
      const validatedData = [];
      const initialErrors = {};

      parsed.forEach((obj, index) => {
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
          allErrors.push(`Item ${index + 1} is not a valid object`);
          return;
        }

        const errs = {};
        Object.entries(obj).forEach(([key, value]) => {
          const err = validateValue(key, value);
          if (err) {
            errs[key] = err;
            allErrors.push(`Item ${index + 1} → ${key}: ${err}`);
          }
        });

        if (Object.keys(errs).length > 0) {
          initialErrors[index] = errs;
        }

        validatedData.push(obj);
      });

      setErrors(initialErrors);
      
      if (allErrors.length > 0) {
        setSchemaErrors(allErrors);
        setFormData(validatedData);
        return;
      }

      setSchemaErrors([]);
      setFormData(validatedData);

    } catch {
      setSchemaErrors(["Invalid JSON format"]);
      setFormData([]);
    }
  };

  const handleChange = (index, key, value) => {
    setFormData((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [key]: value } : item
      )
    );
    
    const error = validateValue(key, value);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (!newErrors[index]) {
        newErrors[index] = {};
      }
      if (error) {
        newErrors[index][key] = error;
      } else {
        delete newErrors[index][key];
        if (Object.keys(newErrors[index]).length === 0) {
          delete newErrors[index];
        }
      }
      return newErrors;
    });
  };

  const renderField = (key, value, index) => {
    if (typeof value === "boolean") {
      return (
        <input
          type="checkbox"
          checked={value}
          onChange={(e) =>
            handleChange(index, key, e.target.checked)
          }
        />
      );
    }

    if (typeof value === "number") {
      return (
        <input
          type="number"
          value={value}
          onChange={(e) =>
            handleChange(index, key, Number(e.target.value))
          }
        />
      );
    }

    return (
      <input
        type={key.toLowerCase().includes("email") ? "email" : "text"}
        value={value}
        onChange={(e) =>
          handleChange(index, key, e.target.value)
        }
      />
    );
  };


  return (
    <div className="app">
      <h1>JSON to Form Generator</h1>
      <h3 style={{fontStyle:'italic', fontFamily:'fantasy'}}>generate a form from a simple JSON object</h3>
      <div className="container">
        <div className="card json-card">
          <h2>Paste JSON</h2>
          <textarea
            placeholder="Paste JSON array of objects"
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
          />
          <button onClick={generateForm}>Generate Form</button>

          {schemaErrors.length > 0 && (
            <div className="error-list">
              {schemaErrors.map((e, i) => (
                <p key={i} className="error-text">{e}</p>
              ))}
            </div>
          )}
        </div>

        <div className="card form-card">
          <h2>Generated Form</h2>
          <form>
            {formData.map((item, index) => (
              <div key={index} className="form-group">
                <h4>Object {index + 1}</h4>

                {Object.entries(item).map(([key, value]) => (
                  <div key={key} className="form-field">
                    <label>{key}</label>
                    {renderField(key, value, index)}
                    {errors[index] && errors[index][key] && (
                      <span className="error-text">{errors[index][key]}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}

          </form>
        </div>
      </div>
    </div>
  );
}
