import { useEffect, useState } from "react";

type User = {
  id?: number;
  fname: string;
  email: string;
  mobile: string;
  role: string;
  password?: string;

  created_by?: string;
  created_at?: string;

  updated_by?: string;
  updated_at?: string;
};

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newUser, setNewUser] = useState<User>({
    fname: "",
    email: "",
    mobile: "",
    role: "",
    password: "",
  });

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<User | null>(null);

  // ✅ FETCH USERS FROM BACKEND
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/v1/auth/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ CREATE USER
  const handleCreateUser = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      const res = await fetch("http://127.0.0.1:8000/api/v1/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
        ...newUser,
        created_by: currentUser.fname,
      }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.detail);
        return;
      }

      alert("User Created ✅");
      fetchUsers();

      setNewUser({
        fname: "",
        email: "",
        mobile: "",
        role: "",
        password: "",
      });

      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ DELETE USER
  const handleDelete = async (id: number) => {
    try {
      await fetch(`http://127.0.0.1:8000/api/v1/auth/users/${id}`, {
        method: "DELETE",
      });

      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ EDIT
  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setEditForm(users[index]);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditForm(null);
  };

  // ✅ UPDATE USER
  const handleUpdate = async () => {
    if (editingIndex === null || !editForm) return;

    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
      await fetch(
        `http://127.0.0.1:8000/api/v1/auth/users/${editForm.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
        ...editForm,
        updated_by: currentUser.fname,
      }),
        }
      );

      fetchUsers();
      setEditingIndex(null);
      setEditForm(null);
    } catch (err) {
      console.error(err);
    }
  };

  // SEARCH
  const filteredUsers = users.filter((user) =>
    `${user.fname} ${user.email} ${user.role} ${user.mobile}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-md p-6">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">
            Users List
          </h1>

          <div className="flex gap-3 items-center">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border px-4 py-2 rounded-lg text-sm outline-none focus:border-blue-500"
            />

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm"
            >
              + Create User
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-gray-200">
          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Role</th>
                <th className="px-4 py-3 text-left">Mobile</th>
                <th className="px-4 py-3 text-left">Created</th>
                <th className="px-4 py-3 text-left">Updated</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={user.id} className="border-t hover:bg-gray-50">

                  <td className="px-4 py-3">{index + 1}</td>

                  <td className="px-4 py-3">
                    {editingIndex === index ? (
                      <input
                        value={editForm?.fname || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm!, fname: e.target.value })
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.fname
                    )}
                  </td>

                  <td className="px-4 py-3">
                    {editingIndex === index ? (
                      <input
                        value={editForm?.email || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm!, email: e.target.value })
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.email
                    )}
                  </td>

                  <td className="px-4 py-3">
                    {editingIndex === index ? (
                      <input
                        value={editForm?.role || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm!, role: e.target.value })
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                        {user.role}
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3">
                    {editingIndex === index ? (
                      <input
                        value={editForm?.mobile || ""}
                        onChange={(e) =>
                          setEditForm({ ...editForm!, mobile: e.target.value })
                        }
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.mobile
                    )}
                  </td>
                  {/* CREATED */}
<td className="px-4 py-3 text-xs text-gray-500">
  <div>{user.created_by || "-"}</div>
  <div>
    {user.created_at
      ? new Date(user.created_at).toLocaleString()
      : "-"}
  </div>
</td>

{/* UPDATED */}
<td className="px-4 py-3 text-xs text-gray-500">
  <div>{user.updated_by || "-"}</div>
  <div>
    {user.updated_at
      ? new Date(user.updated_at).toLocaleString()
      : "-"}
  </div>
</td>

                  <td className="px-4 py-3 text-center">
  <div className="flex justify-center items-center gap-2 whitespace-nowrap">
    {editingIndex === index ? (
      <>
        <button
          onClick={handleUpdate}
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          Save
        </button>

        <button
          onClick={handleCancelEdit}
          className="bg-gray-500 text-white px-3 py-1 rounded"
        >
          Cancel
        </button>
      </>
    ) : (
      <>
        <button
          onClick={() => handleEdit(index)}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(user.id!)}
          className="bg-red-600 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </>
    )}
  </div>
</td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* MODAL SAME */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-[400px] p-6 rounded-xl">

            <h2 className="text-xl font-semibold mb-4">Create User</h2>

            <input
              placeholder="Name"
              value={newUser.fname}
              onChange={(e) =>
                setNewUser({ ...newUser, fname: e.target.value })
              }
              className="border w-full mb-2 px-3 py-2 rounded"
            />

            <input
              placeholder="Email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              className="border w-full mb-2 px-3 py-2 rounded"
            />

            <input
              placeholder="Mobile"
              value={newUser.mobile}
              onChange={(e) =>
                setNewUser({ ...newUser, mobile: e.target.value })
              }
              className="border w-full mb-2 px-3 py-2 rounded"
            />

            <input
              placeholder="Role"
              value={newUser.role}
              onChange={(e) =>
                setNewUser({ ...newUser, role: e.target.value })
              }
              className="border w-full mb-2 px-3 py-2 rounded"
            />

            <input
              placeholder="Password"
              type="password"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              className="border w-full mb-4 px-3 py-2 rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleCreateUser}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}