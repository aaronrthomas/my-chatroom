import { getInitials, getAvatarColor, formatMessageTime } from '../utils';

export default function Message({ message, isOwn, isConsecutive }) {
  const classes = [
    'message',
    isOwn ? 'own' : 'other',
    isConsecutive ? 'consecutive' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div
        className="message-avatar"
        style={{ background: getAvatarColor(message.senderName) }}
      >
        {getInitials(message.senderName)}
      </div>
      <div className="message-content">
        {!isConsecutive && (
          <span className="message-sender">{message.senderName}</span>
        )}
        <div className="message-bubble">{message.text}</div>
        <span className="message-time">
          {formatMessageTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}
