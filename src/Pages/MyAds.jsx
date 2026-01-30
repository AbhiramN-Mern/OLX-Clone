import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../Firebase/Firebase';
import { useAuth } from '../Contexts/useAuth';
import { useItems } from '../Contexts/ItemContext';
import { useToast } from '../Contexts/ToastContext';
import Navbar from '../Components/Navbar/Navbar';

const MyAds = () => {
  const { user } = useAuth();
  const { fetchItems } = useItems();
  const { showToast } = useToast();
  const [myItems, setMyItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', category: '', price: '', desc: '' });
  const [editImage, setEditImage] = useState(null);

  const fetchMyAds = async () => {
    if (!user) return;
    try {
      const q = query(collection(db, "products"), where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);
      const ads = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMyItems(ads);
    } catch (error) {
      console.error("Error fetching my ads:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAds();
  }, [user]);

  // Function to delete an ad
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this ad?")) {
      try {
        await deleteDoc(doc(db, "products", id));
        setMyItems(myItems.filter(item => item.id !== id)); // Update UI
        // Refresh global items so Home list updates immediately
        try { await fetchItems(); } catch (err) { console.error('Failed to refresh items after delete', err) }
        showToast('Ad deleted successfully');
      } catch (error) {
        showToast("Error deleting ad: " + error.message, { type: 'error' });
      }
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ title: item.title || '', category: item.category || '', price: item.price || '', desc: item.desc || '' });
    setEditImage(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: '', category: '', price: '', desc: '' });
    setEditImage(null);
  };

  const readFileAsDataURL = (file) => new Promise((res, rej) => {
    const reader = new FileReader();
    reader.onerror = rej;
    reader.onload = () => res(reader.result);
    reader.readAsDataURL(file);
  });

  const handleEditSubmit = async (id) => {
    try {
      const updateData = { ...editForm };
      if (editImage) {
        const dataURL = await readFileAsDataURL(editImage);
        updateData.imageURL = dataURL;
      }
      await updateDoc(doc(db, 'products', id), updateData);
      await fetchItems();
      setMyItems((prev) => prev.map(i => i.id === id ? { ...i, ...updateData } : i));
      setEditingId(null);
      showToast('Ad updated successfully');
    } catch (err) {
      console.error('Edit failed', err);
      showToast('Failed to update ad', { type: 'error' });
    }
  };

  return (
    <div className="bg-[#f2f4f5] min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto p-4 md:p-10">
        <h1 className="text-2xl font-bold text-olx-blue mb-6">Manage My Ads</h1>
        
        {loading ? (
          <p>Loading your ads...</p>
        ) : myItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myItems.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded shadow flex gap-4">
                {editingId === item.id ? (
                  <div className="flex-1">
                    <input className="w-full border p-2 mb-2" value={editForm.title} onChange={(e) => setEditForm({...editForm, title: e.target.value})} />
                    <input className="w-full border p-2 mb-2" value={editForm.category} onChange={(e) => setEditForm({...editForm, category: e.target.value})} />
                    <input className="w-full border p-2 mb-2" value={editForm.price} onChange={(e) => setEditForm({...editForm, price: e.target.value})} />
                    <textarea className="w-full border p-2 mb-2" value={editForm.desc} onChange={(e) => setEditForm({...editForm, desc: e.target.value})} />
                    <input type="file" className="mb-2" onChange={(e) => setEditImage(e.target.files[0])} />
                    <div className="flex gap-2">
                      <button onClick={() => handleEditSubmit(item.id)} className="px-3 py-1 bg-olx-blue text-white rounded">Save</button>
                      <button onClick={cancelEdit} className="px-3 py-1 border rounded">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <img src={item.imageURL} alt="" className="w-24 h-24 object-cover rounded" />
                    <div className="flex-1">
                      <h2 className="font-bold text-lg">₹ {item.price}</h2>
                      <p className="text-sm text-gray-600 truncate">{item.title}</p>
                      <div className="mt-4 flex gap-2">
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="text-xs font-bold text-red-600 border border-red-600 px-3 py-1 rounded hover:bg-red-50"
                        >
                          DELETE
                        </button>
                        <button onClick={() => startEdit(item)} className="text-xs font-bold text-olx-blue border border-olx-blue px-3 py-1 rounded hover:bg-slate-50">EDIT</button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded">
            <p className="text-gray-500">You haven't posted any ads yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAds;