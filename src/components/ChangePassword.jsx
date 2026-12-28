import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import AuthContext from "./AuthContext";

const ChangePassword = () => {
    const { onLogout } = useContext(AuthContext);
    const entityEmptyObj = {
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
    };
    const [entity, setEntity] = useState(entityEmptyObj);
    const [formError, setFormError] = useState({});

    const onHandleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setEntity((data) => ({ ...data, [name]: value }));
    };

    const navigate = useNavigate();

    const validateForm = () => {
        let errObj = {};
        if (entity.oldPassword === "") {
            errObj.oldPassword = "Old Password is required.";
        }
        if (entity.newPassword === "") {
            errObj.newPassword = "New Password is required.";
        }
        if (entity.confirmPassword === "") {
            errObj.confirmPassword = "Confirm Password is required.";
        }
        setFormError({ ...errObj });
        return Object.keys(errObj).length < 1;
    };

    const getUserInfo = () => {
        try {
            return JSON.parse(sessionStorage.getItem("userInfo")) || {};
        } catch (e) {
            console.error("Failed to parse userInfo:", e);
            return {};
        }
    };

    const getToken = () => getUserInfo().token;
    const getId = () => getUserInfo().id;

    const handleClick = async (obj) => {
        let isValidate = validateForm();
        if(isValidate) {
            try {
                const token = getToken();
                const id = getId();

                if (!token || !id) {
                    console.warn("Missing token or user ID");
                    return;
                }

                await axios.put(
                    `/api/auth/change-password/${id}`,
                    obj,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setEntity(entityEmptyObj);
                toast.success("Please login with new password");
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
                        <h3>Change Password</h3>
                    </div>
                </div>
            </div>
            <div className="m-4">
                <div className="card shadow-sm">
                    <div className="card-body">
                        <form>
                            <div className="row">
                                <div className="col-md-3">
                                    <label htmlFor="oldPassword" className="col-form-label fw-bold">
                                        Old Password:
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="oldPassword"
                                        name="oldPassword"
                                        value={entity.oldPassword}
                                        onChange={(e) => onHandleChange(e)}
                                        required data-testid="change-password-old"
                                    />
                                    <small className="text-danger">
                                        {formError.oldPassword}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="newPassword" className="col-form-label fw-bold">
                                        New Password:
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="newPassword"
                                        name="newPassword"
                                        value={entity.newPassword}
                                        onChange={(e) => onHandleChange(e)}
                                        required data-testid="change-password-new"
                                    />
                                    <small className="text-danger">
                                        {formError.newPassword}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="confirmPassword" className="col-form-label fw-bold">
                                        Confirm New Password:
                                    </label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={entity.confirmPassword}
                                        onChange={(e) => onHandleChange(e)}
                                        required data-testid="change-password-confirm"
                                    />
                                    <small className="text-danger">
                                        {formError.confirmPassword}
                                    </small>
                                </div>
                                <div className="col-md-3">
                                    <label htmlFor="confirmPassword" style={{visibility: "hidden"}} className="col-form-label fw-bold">
                                        Change Password Button:
                                    </label> <b />
                                    <button onClick={() => handleClick(entity)} 
                                        type="button" data-testid="change-password-button"
                                        className="btn btn-success">Change Password</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChangePassword;