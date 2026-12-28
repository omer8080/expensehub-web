import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import AuthContext from "./AuthContext";

const ForgotPassword = () => {
    const { onLogout } = useContext(AuthContext);
    const entityEmptyObj = {
        email: ""
    };
    const [entity, setEntity] = useState(entityEmptyObj);
    const [formError, setFormError] = useState({});

    const navigate = useNavigate();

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
        setFormError({ ...errObj });
        return Object.keys(errObj).length < 1;
    };

    const handleClick = async (obj) => {
        let isValidate = validateForm();
        if(isValidate) {
            try {
                await axios.put(
                    '/api/auth/forgot-password',
                    obj,
                );
                setEntity(entityEmptyObj);
                toast.success("Please login with default password");
                onLogout();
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
                        <h3>Forgot Password</h3>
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
                                    />
                                    <small className="text-danger">
                                        {formError.email}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="Button" className="col-form-label fw-bold" style={{visibility: "hidden"}}>Get New Password</label><br />
                                    <button onClick={() => handleClick(entity)} type="button" className="btn btn-success">Get New Password</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword;