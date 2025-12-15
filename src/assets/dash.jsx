import React, { useState, useEffect } from "react";

// بيانات وهمية لمحاكاة البيانات التي ستأتي من الـ Backend
const mockData = {
  totalUnits: 1540,
  expiringSoon: 45, // وحدات تنتهي خلال 7 أيام
  lowStockType: "O-",
  inventoryByBloodType: [
    { type: "A+", count: 350, color: "#f7941d" },
    { type: "A-", count: 120, color: "#ffc107" },
    { type: "B+", count: 280, color: "#28a745" },
    { type: "B-", count: 90, color: "#17a2b8" },
    { type: "O+", count: 450, color: "#007bff" },
    { type: "O-", count: 50, color: "#dc3545" }, // منخفضة جداً
    { type: "AB+", count: 150, color: "#6610f2" },
    { type: "AB-", count: 50, color: "#fd7e14" },
  ],
  expiringAlerts: [
    { id: "UNIT1024", type: "A+", expiry: "2026-01-01", daysLeft: 7 },
    { id: "UNIT1055", type: "B-", expiry: "2025-12-25", daysLeft: 10 },
    { id: "UNIT1088", type: "O+", expiry: "2026-01-05", daysLeft: 12 },
    // ... المزيد من الوحدات ...
  ],
};

// **********************************************
// 1. المكون الفرعي: بطاقة الملخص (Summary Card)
// **********************************************
const SummaryCard = ({ title, value, unit, color }) => (
  <div style={{ ...styles.card, borderLeft: `5px solid ${color}` }}>
    <p style={styles.cardTitle}>{title}</p>
    <h2 style={{ ...styles.cardValue, color: color }}>{value}</h2>
    <p style={styles.cardUnit}>{unit}</p>
  </div>
);

// **********************************************
// 2. المكون الفرعي: جدول التنبيهات
// **********************************************
const AlertsTable = ({ alerts }) => (
  <div style={styles.alertBox}>
    <h4 style={styles.alertTitle}>تنبيهات الانتهاء (أقل من 10 أيام)</h4>
    <div style={styles.alertList}>
      {alerts.slice(0, 5).map(
        (
          alert // عرض أول 5 تنبيهات فقط
        ) => (
          <div key={alert.id} style={styles.alertItem}>
            <span style={{ fontWeight: "bold" }}>{alert.type}</span>
            <span style={styles.alertDetail}>رقم: {alert.id}</span>
            <span style={styles.alertDetail}>ينتهي في: {alert.expiry}</span>
          </div>
        )
      )}
    </div>
    {alerts.length > 5 && (
      <p style={styles.alertFooter}>... +{alerts.length - 5} تنبيهات أخرى</p>
    )}
  </div>
);

// **********************************************
// 3. المكون الرئيسي: لوحة التحكم
// **********************************************
const InventoryDashboard = () => {
  // في الواقع العملي: ستستخدم useEffect لجلب البيانات من الـ API
  // const [inventoryData, setInventoryData] = useState(null);
  // useEffect(() => { /* Axios call here */ }, []);

  const inventoryData = mockData;

  if (!inventoryData) {
    return <div style={styles.loading}>جاري تحميل بيانات المخزون...</div>;
  }

  // حساب بعض القيم المشتقة
  const lowStockCount =
    inventoryData.inventoryByBloodType.find(
      (d) => d.type === inventoryData.lowStockType
    )?.count || 0;

  return (
    <div style={styles.dashboardContainer}>
      <h1 style={styles.mainTitle}>لوحة التحكم الرئيسية لبنك الدم</h1>

      {/* صف بطاقات الملخص */}
      <div style={styles.summaryRow}>
        <SummaryCard
          title="إجمالي وحدات الدم"
          value={inventoryData.totalUnits}
          unit="وحدة"
          color="#007bff" // أزرق
        />
        <SummaryCard
          title="وحدات على وشك الانتهاء"
          value={inventoryData.expiringSoon}
          unit="وحدة (أقل من 7 أيام)"
          color="#dc3545" // أحمر (خطر)
        />
        <SummaryCard
          title="أقل فصيلة متوفرة"
          value={`${inventoryData.lowStockType} (${lowStockCount})`}
          unit="وحدة"
          color="#ffc107" // أصفر (تحذير)
        />
      </div>

      {/* صف الرسوم البيانية والتنبيهات */}
      <div style={styles.contentRow}>
        {/* 1. جدول التنبيهات (على اليمين في RTL) */}
        <div style={styles.alertContainer}>
          <AlertsTable alerts={inventoryData.expiringAlerts} />
        </div>

        {/* 2. مكان الرسم البياني للتوزيع (سنضيفه لاحقاً باستخدام مكتبة مثل Recharts) */}
        <div style={styles.chartPlaceholder}>
          <h4 style={styles.chartTitle}>توزيع المخزون حسب الفصيلة</h4>
          {/* هنا سيتم دمج BloodTypeChart.js */}
          <p>مساحة لرسم بياني دائري يوضح نسب الفصائل...</p>
          <div
            style={{
              padding: "20px",
              backgroundColor: "#e9ecef",
              borderRadius: "4px",
            }}
          >
            {inventoryData.inventoryByBloodType.map((item) => (
              <p key={item.type}>
                {item.type}: {item.count} وحدة
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// **********************************************
// الأنماط (Styles) الأساسية
// **********************************************
const styles = {
  dashboardContainer: {
    padding: "20px",
    backgroundColor: "#f8f9fa", // خلفية فاتحة
    minHeight: "100vh",
    direction: "rtl",
  },
  mainTitle: {
    textAlign: "right",
    color: "#343a40",
    marginBottom: "30px",
  },
  summaryRow: {
    display: "flex",
    gap: "20px",
    justifyContent: "space-around",
    marginBottom: "40px",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
    textAlign: "center",
  },
  cardTitle: {
    margin: "0 0 10px 0",
    fontSize: "16px",
    color: "#6c757d",
  },
  cardValue: {
    margin: "0",
    fontSize: "36px",
    fontWeight: "bold",
  },
  cardUnit: {
    margin: "5px 0 0 0",
    fontSize: "14px",
    color: "#adb5bd",
  },
  contentRow: {
    display: "flex",
    gap: "20px",
    // عكس الترتيب ليتوافق مع RTL
    flexDirection: "row-reverse",
  },
  chartPlaceholder: {
    flex: 2, // يأخذ مساحة أكبر
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
  },
  chartTitle: {
    color: "#343a40",
    borderBottom: "1px solid #eee",
    paddingBottom: "10px",
  },
  alertContainer: {
    flex: 1, // يأخذ مساحة أقل
  },
  alertBox: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
  },
  alertTitle: {
    color: "#dc3545",
    borderBottom: "2px solid #dc3545",
    paddingBottom: "10px",
    marginBottom: "15px",
  },
  alertItem: {
    padding: "10px 0",
    borderBottom: "1px dotted #eee",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
  },
  alertDetail: {
    color: "#6c757d",
  },
};

export default InventoryDashboard;
