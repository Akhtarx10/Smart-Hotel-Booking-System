import React, { useState } from 'react';
import { FaStar, FaReply, FaUser, FaCheck, FaTimes, FaEdit } from 'react-icons/fa';

const ManagerReviewTable = ({ reviews = [], onReply }) => {
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (reviewId) => {
    if (!replyText.trim()) return;
    onReply(reviewId, replyText);
    setReplyingTo(null);
    setReplyText('');
  };

  if (reviews.length === 0) {
    return <div className="text-center py-5 text-muted">No reviews found for your hotels.</div>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th className="ps-4">Hotel & Guest</th>
            <th>Rating & Comment</th>
            <th>Response</th>
            <th className="text-end pe-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map(review => (
            <tr key={review._id}>
              <td className="ps-4">
                <div className="fw-bold">{review.hotelName}</div>
                <div className="small text-muted"><FaUser className="me-1"/> {review.userName}</div>
              </td>
              <td>
                <div className="text-warning mb-1">
                  {[...Array(5)].map((_, i) => <FaStar key={i} className={i < review.rating ? "" : "text-light"} />)}
                </div>
                <div className="small text-dark text-truncate" style={{maxWidth: '200px'}} title={review.comment}>
                  {review.comment}
                </div>
              </td>
              <td>
                {replyingTo === review._id ? (
                  <div className="input-group input-group-sm">
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="Write a reply..." 
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      autoFocus
                    />
                    <button className="btn btn-primary" onClick={() => handleReplySubmit(review._id)} title="Send Reply">
                      <FaCheck />
                    </button>
                  </div>
                ) : review.managerReply ? (
                  <div className="small text-success fw-medium">
                    <FaReply className="me-1"/> {review.managerReply}
                  </div>
                ) : (
                  <span className="text-muted small italic">No response yet</span>
                )}
              </td>
              <td className="text-end pe-4">
                {replyingTo === review._id ? (
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => {setReplyingTo(null); setReplyText('');}} title="Cancel">
                    <FaTimes />
                  </button>
                ) : review.managerReply ? (
                  <button 
                    className="btn btn-sm btn-outline-info" 
                    onClick={() => {
                      setReplyingTo(review._id);
                      setReplyText(review.managerReply);
                      console.log(review.managerReply);
                    }} 
                    title="Edit Reply"
                  >
                    <FaEdit className="me-1"/> Edit
                  </button>
                ) : (
                  <button className="btn btn-sm btn-outline-primary" onClick={() => setReplyingTo(review._id)} title="Reply to Review">
                    <FaReply className="me-1"/> Reply
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManagerReviewTable;