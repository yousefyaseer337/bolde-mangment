import React, { useState } from "react";

const NewUnitForm = ({ onAddUnit }) => {
  // حالة النموذج
  const [formData, setFormData] = useState({
    uniqueId: "",
    bloodType: "",
    donationDate: "",
    expiryDate: "",
    storageLocation: "",
  });

  // قائمة الفصائل (لإظهارها في قائمة منسدلة)
  const bloodTypes = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];

  // التعامل مع التغييرات في حقول النموذج
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // التعامل مع إرسال النموذج
  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا سيتم استدعاء API لإرسال البيانات إلى الـ Backend
    console.log("بيانات وحدة الدم الجديدة:", formData);

    // **********************************************
    // TODO: هنا يتم استدعاء دالة Axios لإرسال البيانات إلى API في Express
    // **********************************************

    // إعادة تعيين النموذج بعد الإرسال الناجح
    setFormData({
      uniqueId: "",
      bloodType: "",
      donationDate: "",
      expiryDate: "",
      storageLocation: "",
    });

    if (onAddUnit) {
      onAddUnit(formData);
    }
  };

  return (
    <div className="new-unit-form-container" style={styles.container}>
      <h3 style={styles.title}>تسجيل وحدة دم جديدة</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        {/* 1. رقم الوحدة الفريد */}
        <div style={styles.formGroup}>
          <label htmlFor="uniqueId" style={styles.label}>
            الرقم الفريد للوحدة:
          </label>
          <input
            type="text"
            id="uniqueId"
            name="uniqueId"
            value={formData.uniqueId}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        {/* 2. فصيلة الدم */}
        <div style={styles.formGroup}>
          <label htmlFor="bloodType" style={styles.label}>
            فصيلة الدم:
          </label>
          <select
            id="bloodType"
            name="bloodType"
            value={formData.bloodType}
            onChange={handleChange}
            required
            style={styles.input}
          >
            <option value="">اختر الفصيلة</option>
            {bloodTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* 3. تاريخ التبرع */}
        <div style={styles.formGroup}>
          <label htmlFor="donationDate" style={styles.label}>
            تاريخ التبرع:
          </label>
          <input
            type="date"
            id="donationDate"
            name="donationDate"
            value={formData.donationDate}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        {/* 4. تاريخ الانتهاء */}
        <div style={styles.formGroup}>
          <label htmlFor="expiryDate" style={styles.label}>
            تاريخ الانتهاء:
          </label>
          <input
            type="date"
            id="expiryDate"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        {/* 5. موقع التخزين */}
        <div style={styles.formGroup}>
          <label htmlFor="storageLocation" style={styles.label}>
            موقع التخزين (ثلاجة/رف):
          </label>
          <input
            type="text"
            id="storageLocation"
            name="storageLocation"
            value={formData.storageLocation}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </div>

        <button type="submit" style={styles.button}>
          تسجيل الوحدة
        </button>
      </form>
    </div>
  );
};

// بعض الأنماط البسيطة لتسهيل العرض الأولي
const styles = {
  container: {
    maxWidth: "500px",
    margin: "50px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    color: "#d9534f", // لون أحمر يرمز للدم
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    direction: "rtl", // لدعم اللغة العربية
  },
  formGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    textAlign: "right",
  },
  input: {
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    fontSize: "16px",
  },
  button: {
    padding: "12px 20px",
    backgroundColor: "#5cb85c", // لون أخضر يرمز للنجاح
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    marginTop: "10px",
  },
};

export default NewUnitForm;
