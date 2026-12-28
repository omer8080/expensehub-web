/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import moment from "moment";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

const ExpenseList = () => {
  const expenseEmptyObj = {expense_type: "", expense_date: "", amount: "", notes: "", attachment: {}};
  const month = moment().format('M');
  const year = moment().format('YYYY');
  const [expenseList, setExpenseList] = useState([]);
  const [expenseObj, setExpenseObj] = useState(expenseEmptyObj);
  const [attachment, setAttachment] = useState(null);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [expenseMonth, setExpenseMonth] = useState(moment().format("YYYY-MM"));

  const formatDate = (str) => {
    return moment(str).format("DD/MM/YYYY");
  };

  const getToken = () => {
    const userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    return userInfo.token;
  };

  const getExpenseList = (monthParam, yearParam) => {
    axios
      .get("/api/expenses", {
        headers: { Authorization: `${getToken()}` },
        params: {
          month: monthParam,
          year: yearParam
        }
      })
      .then((response) => {
        setExpenseList(response.data.data);
      })
      .catch((error) => {
        console.log("error", error);
        toast.error("Unable to get Expenses");
      });
  };

  const onOpenDelete = (id, index) => {
    Swal.fire({
      title: `Do you want to delete this expense</b>`,
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      icon: "warning",
      didOpen: () => {
      Swal.getConfirmButton()?.setAttribute(
        'data-testid',
        `delete-confirm-button-${index}`
      );
      Swal.getCancelButton()?.setAttribute(
        'data-testid',
        `delete-cancel-button-${index}`
      );
    },
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`/api/expenses/${id}`, {
            headers: { Authorization: `${getToken()}` },
          })
          .then(() => {
            getExpenseList(month, year);
            toast.success(`Expense is deleted successfully.`);
          })
          .catch((error) => {
            console.log(error);
            toast.error("Error is deleting Expense Data");
          });
      }
    });
  };

  const onHandleChange = (e) => {
    const { name, value } = e.target;
    setExpenseObj((prev) => ({ ...prev, [name]: value }));
  };

  const onHandleFileChange = (e) => {
    setAttachment(e.target.files[0]);
  };

  const handleSearch = () => {
    const date = moment(expenseMonth, "YYYY-MM").format("YYYY-M");
    const modifiedYear = date.split('-')[0];
    const modifiedMonth = date.split('-')[1];
    getExpenseList(modifiedMonth, modifiedYear);
  };

  const handleDownloadPDF = async () => {
    const date = moment(expenseMonth, "YYYY-MM").format("YYYY-M");
    const modifiedYear = date.split('-')[0];
    const modifiedMonth = date.split('-')[1];
    try {
      const response = await axios.get(
        `/api/expenses/export/pdf`,
        {
          headers: {
            Authorization: getToken(),
          },
          params: {
            month: modifiedMonth,
            year: modifiedYear
          },
          responseType: "blob",
        }
      );

      // Get filename from Content-Disposition if available
      const contentDisposition = response.headers["content-disposition"];

      let filename = "attachment";

      if (contentDisposition) {
        const match = contentDisposition.match(
          /filename="([^"]+)"/
        );

        if (match?.[1]) {
          filename = decodeURIComponent(match[1]);
        }
      }

      // Create a temporary URL for the blob
      const blob = new Blob(
        [response.data],
        { type: response.headers["content-type"] }
      );

      const url = window.URL.createObjectURL(blob);

      // Create temporary download link
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;

      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Download error:", error);
      toast.error("Unable to download attachment");
    }
  };

  const onHandleDownload = async (expenseId, attachmentId) => {
    try {
      const response = await axios.get(
        `/api/attachments/${attachmentId}/expenses/${expenseId}/download`,
        {
          headers: {
            Authorization: getToken(),
          },
          responseType: "blob",
        }
      );

      // Get filename from Content-Disposition if available
      const contentDisposition = response.headers["content-disposition"];

      let filename = "attachment";

      if (contentDisposition) {
        const match = contentDisposition.match(
          /filename="([^"]+)"/
        );

        if (match?.[1]) {
          filename = decodeURIComponent(match[1]);
        }
      }

      // Create a temporary URL for the blob
      const blob = new Blob(
        [response.data],
        { type: response.headers["content-type"] }
      );

      const url = window.URL.createObjectURL(blob);

      // Create temporary download link
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;

      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);

    } catch (error) {
      console.error("Download error:", error);
      toast.error("Unable to download attachment");
    }
  };

  const onHandleDeleteAttachment = (attachmentId) => {
    Swal.fire({
      title: `Do you want to delete this attachment</b>`,
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      icon: "warning",
      confirmButtonAttributes: {
        'data-testid': 'delete-attachment-button',
      },
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`/api/attachments/${attachmentId}`, {
            headers: { Authorization: `${getToken()}` },
          })
          .then((response) => {
            setAttachment(null);
            setExpenseObj(prevObj => ({...prevObj, attachment: {}}));
            getExpenseList(month, year);
            toast.success(response.data.message);
          })
          .catch((error) => {
            console.log("error", error);
            toast.error("Unable to get Expenses");
          });
      }
    });
  };

  const openForm = (id = null) => {
    if(id) {
      axios
        .get(`/api/expenses/${id}`, {
          headers: { Authorization: `${getToken()}` }
        })
        .then((response) => {
          setExpenseObj(response.data.data);
          handleShow();
        })
        .catch((error) => {
          console.log("error", error);
          toast.error("Unable to get Expense data");
        });
    } else {
      setExpenseObj(expenseEmptyObj);
      setAttachment(null);
      handleShow();
    }
  };

  const handleSave = async (obj) => {
    try {
      const formData = new FormData();

      // JSON data expected by the API
      formData.append(
        "expense",
        JSON.stringify({
          expense_type: obj.expense_type,
          expense_date: obj.expense_date,
          amount: obj.amount,
          notes: obj.notes,
        })
      );

      // File attachment
      if (attachment) {
        formData.append("attachment", attachment);
      }
      const method = obj.id ? 'put' : 'post';
      const url = obj.id ? `/api/expenses/${obj.id}` : '/api/expenses';
      await axios[method](url, formData, {
        headers: { Authorization: getToken() }
      });

      toast.success(`Expense ${obj.id ? 'updated' : 'saved'} successfully`);
      getExpenseList(month, year);
      handleClose();
    } catch (error) {
      console.error(
        "Error saving expense:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
    getExpenseList(month, year);
  }, []);

  return (
    <div>
      <div className="shadow-sm p-3 bg-body">
        <div className="row">
          <div className="col-md-6">
            <h3>Expense List</h3>
          </div>
          <div className="col-md-6 text-end">
            <Button onClick={() => openForm()} 
              variant="success"
               data-testid="add-expense-button">
                <i className="fa fa-plus"></i> Add Expense
            </Button>
          </div>
        </div>
      </div>
      <div className="m-4">
        <div className="card shadow-sm">
          {/* <div className="card-header">
            <div className="d-flex gap-2 w-25">
              <input type="month" 
                value={expenseMonth} 
                className="form-control" 
                onChange={(e) => setExpenseMonth(e.target.value)} />
                <Button onClick={handleSearch} variant="primary"
                  data-testid="search-expense-button">Search</Button>
            </div>
            <div className="ms-auto">
              <Button onClick={handleDownloadPDF} variant="link"
                data-testid="download-expense-button">
                Download PDF
              </Button>
            </div>
          </div> */}
          <div className="card-header d-flex align-items-center">
            <div className="d-flex gap-2 w-25">
              <input
                type="month"
                value={expenseMonth}
                className="form-control"
                onChange={(e) => setExpenseMonth(e.target.value)}
              />
              <Button
                onClick={handleSearch}
                variant="primary"
                data-testid="search-expense-button"
              >
                Search
              </Button>
            </div>

            <div className="ms-auto">
              <Button
                onClick={handleDownloadPDF}
                variant="link"
                data-testid="download-expense-button"
              >
                Download PDF
              </Button>
            </div>
          </div>
          <div className="card-body">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th scope="col">Actions</th>
                  <th scope="col">Date</th>
                  <th scope="col">Type</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Attachment</th>
                </tr>
              </thead>
              {expenseList.length === 0 ? (
                <tbody>
                  <tr className="text-center">
                    <td colSpan={5}>No records found.</td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {expenseList.map((obj, index) => (
                    <tr key={obj.id}>
                      <td>
                        <Button onClick={() => openForm(obj.id)} 
                          variant="primary"
                          data-testid={`edit-expense-button-${index}`}
                          size="sm">
                          <i className="fa fa-pencil"></i>
                        </Button>
                        <Button onClick={() => onOpenDelete(obj.id, index)} 
                          variant="danger" 
                          data-testid={`delete-expense-button-${index}`}
                          size="sm"
                          className="ms-1">
                            <i className="fa fa-trash"></i>
                        </Button>
                      </td>
                      <td>{formatDate(obj.expense_date)}</td>
                      <td>{obj.expense_type}</td>
                      <td>{obj.amount}</td>
                      <td>
                        <Button 
                          onClick={() => onHandleDownload(obj.id, obj.attachment?.id)} 
                          variant="link" data-testid="download-attachment-table-button">{obj.attachment?.filename}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
        </div>
      </div>
      <Modal show={show} onHide={handleClose} size="lg">
        <Modal.Header className={expenseObj.id ? "bg-primary" : "bg-success"} closeButton>
          <Modal.Title className="text-white">{expenseObj.id ? "Edit" : "Add"} Expenses</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-4 mb-3">
              <Form.Label className="fw-bold" htmlFor="date">Date</Form.Label>
              <Form.Control
                type="date"
                id="expense_date"
                name="expense_date"
                value={expenseObj.expense_date}
                onChange={onHandleChange}
                data-testid="expense-date-input"
              />
            </div>
            <div className="col-4 mb-3">
              <Form.Label className="fw-bold" htmlFor="expense_type">Type</Form.Label>
              <Form.Select
                aria-label="expense_type"
                id="expense_type"
                name="expense_type"
                value={expenseObj.expense_type}
                onChange={onHandleChange}
                data-testid="expense-type-select"
              >
                <option data-testid="expense-type-option-empty" value="">Select Expense Type</option>
                <option data-testid="expense-type-option-groceries" value="GROCERIES">Groceries</option>
                <option data-testid="expense-type-option-food" value="FOOD">Food</option>
                <option data-testid="expense-type-option-transport" value="TRANSPORT">Transport</option>
                <option data-testid="expense-type-option-tickets" value="TICKETS">Tickets</option>
                <option data-testid="expense-type-option-medical" value="MEDICAL">Medical</option>
                <option data-testid="expense-type-option-others" value="OTHERS">Others</option>
              </Form.Select>

            </div>
            <div className="col-4 mb-3">
              <Form.Label className="fw-bold" htmlFor="amount">Amount</Form.Label>
              <Form.Control
                type="number"
                id="amount"
                name="amount"
                value={expenseObj.amount}
                onChange={onHandleChange}
                data-testid="expense-amount-input"
              />
            </div>
            <div className="col-12 mb-3">
              <Form.Label className="fw-bold" htmlFor="notes">Notes</Form.Label>
              <Form.Control
                as="textarea"
                id="notes"
                name="notes"
                rows={4}
                value={expenseObj.notes}
                onChange={onHandleChange}
                data-testid="expense-notes-textarea"
              />
            </div>
            <div className="col-12 mb-3">
              <Form.Group controlId="formFile">
                <Form.Label className="fw-bold">Attachment</Form.Label>
                <Form.Control
                  type="file"
                  id="attachment"
                  name="attachment"
                  onChange={onHandleFileChange}
                  data-testid="expense-attachment-input"
                />
                {expenseObj.id && expenseObj.attachment?.id && 
                  <div className="mt-2">
                    <Button 
                        onClick={() => onHandleDownload(expenseObj.id, expenseObj.attachment?.id)} 
                        variant="link" data-testid="download-attachment-form-button">
                        {expenseObj.attachment?.filename}
                    </Button>
                    <Button 
                        onClick={() => onHandleDeleteAttachment(expenseObj.attachment?.id)} 
                        className="ms-1"
                        size="sm"
                        data-testid="delete-attachment-form-button"
                        variant="danger">
                        <i className="fa fa-trash"></i>
                    </Button>
                  </div>
                }
              </Form.Group>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleSave(expenseObj)}
            data-testid="save-expense-button">
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ExpenseList;
