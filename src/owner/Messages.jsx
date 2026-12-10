
import { useEffect, useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Messages.css";

function Messages() {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [replies, setReplies] = useState({});

  const loadMessages = () => {
    const all = JSON.parse(localStorage.getItem("sharedMessages") || "[]");

    setMessages(all.filter(
      m => String(m.ownerId) === String(currentUser?.id)
    ));
  };

  useEffect(() => {
    loadMessages();

    const interval = setInterval(loadMessages, 1000);
    window.addEventListener("storage", loadMessages);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", loadMessages);
    };
  }, [currentUser?.id]);

  const sendReply = (conversation) => {
    const value = replies[conversation.key]?.trim();
    if (!value) return;

    const all = JSON.parse(localStorage.getItem("sharedMessages") || "[]");

    all.push({
      id: Date.now(),
      ownerId: currentUser.id,
      tenantId: conversation.tenantId,
      tenantName: conversation.tenantName,
      ownerName: currentUser.name,
      propertyId: conversation.propertyId,
      propertyName: conversation.propertyName,
      senderId: currentUser.id,
      senderRole: "owner",
      message: value,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem("sharedMessages", JSON.stringify(all));

    const notifications = JSON.parse(
      localStorage.getItem("tenantNotifications") || "[]"
    );

    notifications.push({
      id: Date.now() + 1,
      tenantId: conversation.tenantId,
      title: "New Message",
      message: `You received a message from ${currentUser.name}.`,
      date: new Date().toISOString(),
      read: false
    });

    localStorage.setItem("tenantNotifications", JSON.stringify(notifications));

    setReplies(prev => ({ ...prev, [conversation.key]: "" }));
    loadMessages();
  };

  const groups = {};

  messages.forEach(message => {
    const key = `${message.tenantId}_${message.propertyId}`;

    if (!groups[key]) {
      groups[key] = {
        key,
        tenantId: message.tenantId,
        tenantName: message.tenantName,
        propertyId: message.propertyId,
        propertyName: message.propertyName,
        messages: []
      };
    }

    groups[key].messages.push(message);
  });

  const conversations = Object.values(groups);

  return (
    <div className="tenant-messages-page">
      <div className="messages-heading">
        <h2>Messages</h2>
        <p>Communicate with your tenants.</p>
      </div>

      {conversations.length === 0 && (
        <div className="messages-empty">
          <MessageCircle size={40}/>
          <h3>No conversations yet</h3>
          <p>Messages from your tenants will appear here.</p>
        </div>
      )}

      {conversations.map(conversation => (
        <div className="tenant-conversation" key={conversation.key}>
          <div className="conversation-header">
            <div className="conversation-avatar">
              {(conversation.tenantName || "T").charAt(0)}
            </div>
            <div>
              <h3>{conversation.tenantName || "Tenant"}</h3>
              <p>{conversation.propertyName || "Property"}</p>
            </div>
          </div>

          <div className="conversation-body">
            {conversation.messages.map(message => (
              <div
                className={`message-bubble ${
                  message.senderRole === "owner" ? "sent" : "received"
                }`}
                key={message.id}
              >
                <p>{message.message}</p>
                <small>{new Date(message.date).toLocaleString()}</small>
              </div>
            ))}
          </div>

          <div className="conversation-input">
            <input
              placeholder="Reply to tenant..."
              value={replies[conversation.key] || ""}
              onChange={e => setReplies(prev => ({
                ...prev,
                [conversation.key]: e.target.value
              }))}
              onKeyDown={e => {
                if (e.key === "Enter") sendReply(conversation);
              }}
            />

            <button onClick={() => sendReply(conversation)}>
              <Send size={17}/> Send
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Messages;
