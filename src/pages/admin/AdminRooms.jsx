 import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/adminRooms.css";


const DEFAULT_ROOMS = [];

function AdminRooms() {
  const navigate = useNavigate();

  /* ================= LOAD ROOMS ================= */
  const [rooms, setRooms] = useState(() => {
    const stored = localStorage.getItem("adminRooms");
    return stored ? JSON.parse(stored) : DEFAULT_ROOMS;
  });

  useEffect(() => {
    localStorage.setItem("adminRooms", JSON.stringify(rooms));
  }, [rooms]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    type: "",
    images: []
  });

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    price: "",
    type: "",
    images: []
  });

  /* ================= IMAGE UPLOAD ================= */
  const handleImageUpload = (files, isEdit = false) => {
    const readers = [];
    for (let file of files) {
      readers.push(
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(file);
        })
      );
    }

    Promise.all(readers).then((images) => {
      if (isEdit) {
        setEditData((prev) => ({
          ...prev,
          images: [...prev.images, ...images]
        }));
      } else {
        setForm((prev) => ({
          ...prev,
          images: [...prev.images, ...images]
        }));
      }
    });
  };

  /* ================= REMOVE IMAGE ================= */
  const removeFormImage = (index) => {
    setForm({
      ...form,
      images: form.images.filter((_, i) => i !== index)
    });
  };

  const removeEditImage = (index) => {
    setEditData({
      ...editData,
      images: editData.images.filter((_, i) => i !== index)
    });
  };

  /* ================= ADD ROOM ================= */
  const handleAddRoom = () => {
    if (!form.name || !form.price || !form.type || form.images.length === 0)
      return;

    setRooms([
      ...rooms,
      {
        id: Date.now(),
        name: form.name,
        price: Number(form.price),
        type: form.type,
        images: form.images
      }
    ]);

    setForm({ name: "", price: "", type: "", images: [] });
  };

  /* ================= DELETE ROOM ================= */
  const handleDelete = (id) => {
    setRooms(rooms.filter((room) => room.id !== id));
  };

  /* ================= EDIT ================= */
  const handleEdit = (room) => {
    setEditingId(room.id);
    setEditData({
      name: room.name,
      price: room.price,
      type: room.type,
      images: room.images || []
    });
  };

  const handleSave = (id) => {
    setRooms(
      rooms.map((room) =>
        room.id === id
          ? {
              ...room,
              name: editData.name,
              price: Number(editData.price),
              type: editData.type,
              images: editData.images
            }
          : room
      )
    );
    setEditingId(null);
  };

  return (
    <div className="admin-rooms-page">

      <div className="admin-header">
        <h2>Manage Rooms</h2>
        <button onClick={() => navigate("/admin/dashboard")}>
          ← Back
        </button>
      </div>

      {/* ================= ADD ROOM ================= */}
      <div className="add-room-card">
        <h3>Add New Room</h3>

        <input
          type="text"
          placeholder="Room Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price per night"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <input
          type="text"
          placeholder="Room Type"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) => handleImageUpload(e.target.files)}
        />

        {/* IMAGE PREVIEW */}
        <div className="image-preview">
          {form.images.map((img, i) => (
            <div className="image-box" key={i}>
              <img src={img} alt="preview" />
              <button onClick={() => removeFormImage(i)}>×</button>
            </div>
          ))}
        </div>

        <button onClick={handleAddRoom}>Add Room</button>
      </div>

      {/* ================= ROOM LIST ================= */}
      <div className="room-list">
        <h3>Existing Rooms</h3>

        {rooms.map((room) => (
          <div className="room-row" key={room.id}>

            {editingId === room.id ? (
              <div className="edit-fields">
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />
                <input
                  type="number"
                  value={editData.price}
                  onChange={(e) =>
                    setEditData({ ...editData, price: e.target.value })
                  }
                />
                <input
                  type="text"
                  value={editData.type}
                  onChange={(e) =>
                    setEditData({ ...editData, type: e.target.value })
                  }
                />

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) =>
                    handleImageUpload(e.target.files, true)
                  }
                />

                {/* IMAGE PREVIEW */}
                <div className="image-preview">
                  {editData.images.map((img, i) => (
                    <div className="image-box" key={i}>
                      <img src={img} alt="preview" />
                      <button onClick={() => removeEditImage(i)}>×</button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <strong>{room.name}</strong>
                <p>₹{room.price} / night • {room.type}</p>
                <small>{room.images?.length || 0} image(s)</small>
              </div>
            )}

            <div className="room-actions">
              {editingId === room.id ? (
                <>
                  <button className="save-btn" onClick={() => handleSave(room.id)}>
                    Save
                  </button>
                  <button className="cancel-btn" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button className="edit-btn" onClick={() => handleEdit(room)}>
                    Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDelete(room.id)}>
                    Delete
                  </button>
                </>
              )}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminRooms;
