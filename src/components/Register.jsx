import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

const Register = () => {
    const entityEmptyObj = {
        email: "",
        name: ""
    };
    const [entity, setEntity] = useState(entityEmptyObj);
    const [formError, setFormError] = useState({});

    const onHandleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setEntity((data) => ({ ...data, [name]: value }));
    };

    const validateForm = () => {
        let errObj = {};
        if (entity.email === "") {
            errObj.email = "Email is required.";
        }
        if (entity.name === "") {
            errObj.name = "Name is required.";
        }
        setFormError({ ...errObj });
        return Object.keys(errObj).length < 1;
    };

    const handleClick = async (obj) => {
        let isValidate = validateForm();
        if(isValidate) {
            try {
                await axios.post(
                    '/api/auth/register',
                    obj,
                );
                setEntity(entityEmptyObj);
                toast.success("Please login with default password");
            } catch (error) {
                console.error("Error changing password:", error);
            }
        }
    };


    return (
        <div>
            <div className="shadow-sm p-3 bg-body">
                <div className="row">
                    <div className="col-md-12">
                        <h3>Register User</h3>
                    </div>
                </div>
            </div>
            <div className="m-4">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <form>
                            <div className="row">
                                <div className="col-md-3">
                                    <label htmlFor="email" className="col-form-label fw-bold">
                                        Email:
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        value={entity.email}
                                        onChange={(e) => onHandleChange(e)}
                                        required
                                        data-testid="register-email"
                                    />
                                    <small className="text-danger">
                                        {formError.email}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="name" className="col-form-label fw-bold">
                                        Name:
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        value={entity.name}
                                        onChange={(e) => onHandleChange(e)}
                                        required
                                        data-testid="register-name"
                                    />
                                    <small className="text-danger">
                                        {formError.name}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="Button" className="col-form-label fw-bold" style={{visibility: "hidden"}}>Register</label><br />
                                    <button onClick={() => handleClick(entity)}
                                        data-testid="register-button" 
                                        type="button" className="btn btn-success">Register</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register;