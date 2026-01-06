 import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/adminRooms.css";

const DEFAULT_TOURIST = [
  {
    id: 1,
    name: "Baga Beach",
    speciality: "Nightlife & Water Sports",
    description: "Popular Goa beach with nightlife and water sports.",
    images: []
  }
];

function AdminTourist() {
  const navigate = useNavigate();

  /* ================= LOAD ================= */
  const [places, setPlaces] = useState(() => {
    const stored = localStorage.getItem("adminTourist");
    return stored ? JSON.parse(stored) : DEFAULT_TOURIST;
  });

  /* ================= SAVE ================= */
  useEffect(() => {
    localStorage.setItem("adminTourist", JSON.stringify(places));
  }, [places]);

  /* ================= ADD FORM ================= */
  const [form, setForm] = useState({
    name: "",
    speciality: "",
    description: "",
    images: []
  });

  /* ================= EDIT ================= */
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    speciality: "",
    description: "",
    images: []
  });

  /* ================= IMAGE HANDLER ================= */
  const handleImageUpload = (files, isEdit = false) => {
    const readers = [];

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        if (isEdit) {
          setEditData(prev => ({
            ...prev,
            images: [...prev.images, reader.result]
          }));
        } else {
          setForm(prev => ({
            ...prev,
            images: [...prev.images, reader.result]
          }));
        }
      };
      reader.readAsDataURL(file);
      readers.push(reader);
    });
  };

  /* ================= REMOVE IMAGE ================= */
  const removeImage = (index, isEdit = false) => {
    if (isEdit) {
      setEditData(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }));
    } else {
      setForm(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }));
    }
  };

  /* ================= ADD PLACE ================= */
  const handleAdd = () => {
    if (!form.name || !form.speciality || !form.description) return;

    setPlaces([
      ...places,
      {
        id: Date.now(),
        ...form
      }
    ]);

    setForm({ name: "", speciality: "", description: "", images: [] });
  };

  /* ================= DELETE ================= */
  const handleDelete = (id) => {
    setPlaces(places.filter(p => p.id !== id));
  };

  /* ================= EDIT ================= */
  const handleEdit = (place) => {
    setEditingId(place.id);
    setEditData({ ...place });
  };

  const handleSave = (id) => {
    setPlaces(
      places.map(p => (p.id === id ? editData : p))
    );
    setEditingId(null);
  };

  return (
    <div className="admin-rooms-page">
      <div className="admin-header">
        <h2>Manage Tourist Places</h2>
        <button onClick={() => navigate("/admin/dashboard")}>
          ← Back
        </button>
      </div>

      {/* ADD PLACE */}
      <div className="add-room-card">
        <h3>Add Tourist Place</h3>

        <input
          type="text"
          placeholder="Place Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Speciality"
          value={form.speciality}
          onChange={(e) => setForm({ ...form, speciality: e.target.value })}
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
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
            <div key={i} className="preview-box">
              <img src={img} alt="preview" />
              <button onClick={() => removeImage(i)}>✕</button>
            </div>
          ))}
        </div>

        <button onClick={handleAdd}>Add Place</button>
      </div>

      {/* LIST */}
      <div className="room-list">
        <h3>Existing Tourist Places</h3>

        {places.map(place => (
          <div className="room-row" key={place.id}>
            {editingId === place.id ? (
              <div className="edit-fields">
                <input
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                />
                <input
                  value={editData.speciality}
                  onChange={(e) =>
                    setEditData({ ...editData, speciality: e.target.value })
                  }
                />
                <textarea
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                />

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files, true)}
                />

                <div className="image-preview">
                  {editData.images.map((img, i) => (
                    <div key={i} className="preview-box">
                      <img src={img} alt="preview" />
                      <button onClick={() => removeImage(i, true)}>✕</button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <strong>{place.name}</strong>
                <p>{place.speciality}</p>
                <small>{place.images.length} image(s)</small>
              </div>
            )}

            <div className="room-actions">
              {editingId === place.id ? (
                <>
                  <button className="save-btn" onClick={() => handleSave(place.id)}>Save</button>
                  <button className="cancel-btn" onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <button className="edit-btn" onClick={() => handleEdit(place)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(place.id)}>Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminTourist;
