import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getAllContactMessages,
  respondToContactMessage,
  deleteContactMessage,
} from "../services/api"; // ✅ import from your api.js

const AdminContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [responseText, setResponseText] = useState("");
  const [selectedMessageId, setSelectedMessageId] = useState(null);

  // 🔹 Fetch messages on load
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await getAllContactMessages();
      setMessages(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch messages");
    }
  };

  const handleRespond = async (id) => {
    if (!responseText.trim()) {
      toast.warning("Please enter a response");
      return;
    }
    try {
      await respondToContactMessage(id, responseText);
      toast.success("Response sent successfully");
      setResponseText("");
      setSelectedMessageId(null);
      fetchMessages();
    } catch (error) {
      console.error(error);
      toast.error("Failed to send response");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      await deleteContactMessage(id);
      toast.success("Message deleted");
      fetchMessages();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete message");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📩 Contact Messages</h2>

      {messages.length === 0 ? (
        <p className="text-center text-muted">No messages found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Response</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.subject || "N/A"}</td>
                  <td>{msg.message}</td>
                  <td>
                    {msg.adminResponse ? (
                      <span className="text-success">{msg.adminResponse}</span>
                    ) : selectedMessageId === msg.id ? (
                      <div>
                        <textarea
                          className="form-control mb-2"
                          placeholder="Enter your response..."
                          value={responseText}
                          onChange={(e) => setResponseText(e.target.value)}
                        />
                        <button
                          className="btn btn-sm btn-success me-2"
                          onClick={() => handleRespond(msg.id)}
                        >
                          Send
                        </button>
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => setSelectedMessageId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => setSelectedMessageId(msg.id)}
                      >
                        Respond
                      </button>
                    )}
                  </td>
                  <td>
                    {msg.isResolved ? (
                      <span className="badge bg-success">Resolved</span>
                    ) : (
                      <span className="badge bg-warning text-dark">
                        Pending
                      </span>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(msg.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminContactMessages;
