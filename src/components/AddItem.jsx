import React, { useState } from 'react';
import Navbar from "./Navbar";

const CATEGORIES = [
    'Clothing', 'Electronics', 'Power Tools', 'Kitchen', 'Cameras',
    'Sports', 'Music', 'Books', 'Gardening', 'Toys', 'Others'
];

const AddItem = () => {
    const [itemName, setItemName] = useState('');
    const [itemDescription, setItemDescription] = useState('');
    const [itemCategory, setItemCategory] = useState(CATEGORIES[0]);
    const [itemCost, setItemCost] = useState('');
    const [itemImage, setItemImage] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("Uploading...");
        setLoading(true);

        // 1. Safety Check for User Session
        const userData = localStorage.getItem("user");
        if (!userData) {
            setMessage("Error: You must be logged in to post an item.");
            setLoading(false);
            return;
        }
        const user = JSON.parse(userData);

        const formData = new FormData();
        formData.append('item_name', itemName);
        formData.append('item_description', itemDescription);
        formData.append('item_category', itemCategory);
        formData.append('item_cost', itemCost);
        formData.append('item_image', itemImage);
        formData.append('user_id', user.user_id);

        try {
            const response = await fetch('https://quincyj.alwaysdata.net/api/add_item', {
                method: 'POST',
                body: formData,
            });

            // 2. Read response text first to debug if it's not JSON
            const data = await response.json();

            if (response.ok) {
                setMessage("Success! Your item is now live.");
                setItemName('');
                setItemDescription('');
                setItemCost('');
                setItemImage(null);
                e.target.reset();
            } else {
                setMessage(data.message || "Failed to add product.");
            }
        } catch (error) {
            console.error("Error adding item:", error);
            setMessage("Server error. Check if your Flask backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <Navbar />
            <div className="container py-5">
                <div className="row justify-content-center">
                    <div className="col-md-6 card shadow-sm p-4 border-0 rounded-4">
                        <h2 className="text-center mb-4 fw-bold">Post New Item</h2>

                        {message && (
                            <div className={`alert ${message.includes('Success') ? 'alert-success' : 'alert-danger'} border-0 shadow-sm`}>
                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">Item Name</label>
                                <input type="text" className="form-control" value={itemName} onChange={(e) => setItemName(e.target.value)} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">Description</label>
                                <textarea className="form-control" rows="3" value={itemDescription} onChange={(e) => setItemDescription(e.target.value)} required />
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">Category</label>
                                    <select className="form-select" value={itemCategory} onChange={(e) => setItemCategory(e.target.value)}>
                                        {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                    </select>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label fw-semibold">Price (KES)</label>
                                    <input type="number" className="form-control" value={itemCost} onChange={(e) => setItemCost(e.target.value)} required />
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="form-label fw-semibold">Product Image</label>
                                <input type="file" className="form-control" onChange={(e) => setItemImage(e.target.files[0])} required />
                            </div>

                            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold" disabled={loading}>
                                {loading ? "Uploading..." : "List Item Now"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddItem;