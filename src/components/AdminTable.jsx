import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import Loader from "./Loader";
import axios from "axios";


const AdminTable = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 7;

  // ✅ FIX 1: fetchData properly defined
  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/contacts");
      const result = await response.json();
      setData(result);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  // ✅ FIX 2: single useEffect with 5 sec delay
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Pagination logic
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;
  const currentRecords = data.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(data.length / recordsPerPage);

  // Export to Excel
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Contacts");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const file = new Blob([excelBuffer], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    saveAs(file, "Contact_Enquiries.xlsx");
  };

  // ✅ Loader
  if (loading) return <Loader />;


  //for delete

const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete?")) return;

  try {
    await axios.delete(`http://localhost:8080/api/contacts/${id}`);
    alert("Deleted successfully ✅");
    fetchData(); // table refresh
  } catch (error) {
    console.error("Delete error:", error);
    alert("Delete failed ❌");
  }
};

const handleEdit = (data) => {
  setEditData(data); // selected row data
};


const handleUpdate = async () => {
  try {
    await axios.put(
      `http://localhost:8080/api/contacts/${editData.contactId}`,
      {
        name: editData.name,
        email: editData.email,
        phone: editData.phone,
        message: editData.message,
        browser: editData.browser,
        moreInfo: editData.moreInfo,
        statusId: editData.statusId,
        remarks: editData.remarks,
      }
    );

    alert("Updated successfully ✅");

    setEditData(null);   // close form
    fetchData();         // refresh table
  } catch (error) {
    console.error(error);
    alert("Update failed ❌");
  }
};


  return (
    <div style={{ padding: "20px" }}>
      <div className="admin-header" style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Contact Enquiries</h1>

        {/* ✅ FIX 3: export button wired */}
        <button className="export-btn" onClick={exportToExcel}>
          Export Data
        </button>
      </div>

     {editData && (
  <div className="modal-overlay-Table editTable">
    <div className="modal-box">
      <h3>Edit Contact</h3>

      <input
        value={editData.name}
        onChange={(e) =>
          setEditData({ ...editData, name: e.target.value })
        }
        placeholder="Name"
      />

      <input
        value={editData.email}
        onChange={(e) =>
          setEditData({ ...editData, email: e.target.value })
        }
        placeholder="Email"
      />

      <input
        value={editData.phone}
        onChange={(e) =>
          setEditData({ ...editData, phone: e.target.value })
        }
        placeholder="Phone"
      />

      <textarea
        value={editData.message}
        onChange={(e) =>
          setEditData({ ...editData, message: e.target.value })
        }
        placeholder="Message"
      />

      <div className="modal-actions">
        <button onClick={handleUpdate} className="edit-btn">
          Update
        </button>

        <button
          onClick={() => setEditData(null)}
          className="delete-btn"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

  <div className="table-wrapper">
  <table className="custom-table">
    <thead>
      <tr>
        <th>Contact_Id</th>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>More_Info</th>
        <th>Message</th>
        <th>Status_Id</th>
        <th>Created_Date</th>
        <th>User_IP</th>
        <th>Browser</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {currentRecords.length > 0 ? (
        currentRecords.map((item, index) => (
          <tr key={item.contactId || index}>
            <td title={item.contactId}>{item.contactId}</td>
            <td title={item.name}>{item.name}</td>
            <td title={item.email}>{item.email}</td>
            <td title={item.phone}>{item.phone}</td>
            <td title={item.moreInfo}>{item.moreInfo}</td>
            <td  data-tooltip={item.message}>{item.message}</td>
            <td title={item.statusId}>{item.statusId}</td>
            <td title={item.createdDate}>{item.createdDate}</td>
            <td title={item.userIP}>{item.userIP}</td>
            <td title={item.browser}>{item.browser}</td>

            <td>
              <div className="action-btns">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(item)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.contactId)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="11" align="center">
            No Records Found
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

      

      {/* Pagination */}
      <div className="pagination">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Prev
        </button>

        <span className="page-info">
          Page {currentPage} of {totalPages}
        </span>

        <button
          className="page-btn"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminTable;
