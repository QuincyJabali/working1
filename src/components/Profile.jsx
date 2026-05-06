import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaArrowLeft, FaSave, FaTimes, FaEdit } from "react-icons/fa";

const Profile = () => {
    const navigate = useNavigate();
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // State for toggling edit mode and holding form data
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        id: storedUser?.id,
        username: storedUser?.username || "",
        email: storedUser?.email || ""
    });

    const handleSave = async () => {
        try {
            const response = await fetch("https://quincyj.alwaysdata.net/api/update_profile", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                // Update localStorage so the Navbar and Profile reflect changes immediately
                localStorage.setItem("user", JSON.stringify(formData));
                setIsEditing(false);
                alert("Profile Updated!");
                window.location.reload(); // Refresh to sync everything
            } else {
                alert("Failed to update profile.");
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    if (!storedUser) return <div className="container mt-5 text-center"><h3>Please sign in.</h3></div>;

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <button className="btn btn-link text-muted mb-3 d-flex align-items-center gap-2" onClick={() => navigate("/")}>
                        <FaArrowLeft /> Back to Home
                    </button>

                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white py-4 d-flex justify-content-between align-items-center">
                            <h3 className="mb-0">Account Settings</h3>
                            {!isEditing ? (
                                <button className="btn btn-light btn-sm" onClick={() => setIsEditing(true)}>
                                    <FaEdit /> Edit
                                </button>
                            ) : (
                                <div className="d-flex gap-2">
                                    <button className="btn btn-success btn-sm" onClick={handleSave}>
                                        <FaSave /> Save
                                    </button>
                                    <button className="btn btn-danger btn-sm" onClick={() => setIsEditing(false)}>
                                        <FaTimes /> Cancel
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="card-body p-4">
                            <div className="text-center mb-4">
                                <div className="bg-light rounded-circle d-inline-block p-4 border">
                                    <FaUser size={50} className="text-secondary" />
                                </div>
                                <h4 className="mt-2">{formData.username}</h4>
                            </div>

                            <div className="list-group list-group-flush">
                                {/* Username Field */}
                                <div className="list-group-item py-3">
                                    <small className="text-muted d-block">Username</small>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            className="form-control mt-1"
                                            value={formData.username}
                                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        />
                                    ) : (
                                        <strong>{formData.username}</strong>
                                    )}
                                </div>

                                {/* Email Field */}
                                <div className="list-group-item py-3">
                                    <small className="text-muted d-block">Email Address</small>
                                    {isEditing ? (
                                        <input
                                            type="email"
                                            className="form-control mt-1"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    ) : (
                                        <strong>{formData.email || "Add an email..."}</strong>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;