import React, { useState, useEffect } from "react";
import styles from "./Events.module.css";

const Events = () => {
  const [activeTab, setActiveTab] = useState("Events");
  const [events, setEvents] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [eventCount, setEventCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5001/api/events/count")
      .then((res) => res.json())
      .then((data) => setEventCount(data.count || 0))
      .catch((err) => console.error("Event count error:", err));

    fetch("http://localhost:5001/api/customers/count")
      .then((res) => res.json())
      .then((data) => setCustomerCount(data.count || 0))
      .catch((err) => console.error("Customer count error:", err));

    fetch("http://localhost:5001/api/employees/count")
      .then((res) => res.json())
      .then((data) => setEmployeeCount(data.count || 0))
      .catch((err) => console.error("Employee count error:", err));
  }, []);

  useEffect(() => {
    if (activeTab === "Events") {
      fetch("http://localhost:5001/api/events")
        .then((res) => res.json())
        .then((data) => setEvents(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Events fetch error:", err));
    } else if (activeTab === "Customers") {
      fetch("http://localhost:5001/api/customers")
        .then((res) => res.json())
        .then((data) => setCustomers(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Customers fetch error:", err));
    } else if (activeTab === "Employees") {
      fetch("http://localhost:5001/api/employees")
        .then((res) => res.json())
        .then((data) => setEmployees(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Employees fetch error:", err));
    }
  }, [activeTab]);

  const renderTable = () => {
    if (activeTab === "Events") {
      return (
        <>
          <h2 className={styles.tableHeading}>Upcoming Events</h2>
          <p className={styles.tableSubheading}>
            Overview of all upcoming events and their status
          </p>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Event Name</th>
                <th>Type</th>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, index) => (
                <tr key={index}>
                  <td>{event.event_id}</td>
                  <td className={styles.link}>{event.eventName}</td>
                  <td>{event.eventType}</td>
                  <td>{event.date?.split("T")[0]}</td>
                  <td>{event.time?.split(".")[0]}</td>
                  <td>{event.guests}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      );
    } else if (activeTab === "Customers") {
      return (
        <>
          <h2 className={styles.tableHeading}>Registered Customers</h2>
          <p className={styles.tableSubheading}>
            List of all registered customers
          </p>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust, index) => (
                <tr key={index}>
                  <td>{cust.cust_id}</td>
                  <td>{cust.name}</td>
                  <td>{cust.phone}</td>
                  <td>{cust.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      );
    } else if (activeTab === "Employees") {
      return (
        <>
          <h2 className={styles.tableHeading}>Employee Directory</h2>
          <p className={styles.tableSubheading}>List of all employees</p>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={index}>
                  <td>{emp.emp_id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      );
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Employee Dashboard</h1>
      <p className={styles.subheading}>Welcome back, Employee</p>

      <div className={styles.cards}>
        <div className={styles.card}>
          <p className={styles.cardTitle}>TOTAL EVENTS</p>
          <h2 className={styles.cardValue}>{eventCount}</h2>
        </div>
        <div className={styles.card}>
          <p className={styles.cardTitle}>AVAILABLE VENUES</p>
          <h2 className={styles.cardValue}>6</h2>
        </div>
        <div className={styles.card}>
          <p className={styles.cardTitle}>REGISTERED CUSTOMERS</p>
          <h2 className={styles.cardValue}>{customerCount}</h2>
        </div>
        <div className={styles.card}>
          <p className={styles.cardTitle}>EMPLOYEES</p>
          <h2 className={styles.cardValue}>{employeeCount}</h2>
        </div>
      </div>

      <div className={styles.tabs}>
        {["Events", "Customers", "Employees"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`${styles.tab} ${
              activeTab === tab ? styles.activeTab : ""
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.tableContainer}>{renderTable()}</div>
    </div>
  );
};

export default Events;
