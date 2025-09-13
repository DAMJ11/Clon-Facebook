import React, { useState } from 'react';

export const CommentForm = ({ onAddComment }) => {
  const [comment, setComment] = useState('');

  const handleChange = (e) => {
    setComment(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddComment(comment);
      setComment('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-flex align-items-center gap-2">
      <input
        type="text"
        className="form-control"
        placeholder="Escribe un comentario..."
        value={comment}
        onChange={handleChange}
      />
      <button type="submit" className="btn btn-primary">
        Comentar
      </button>
    </form>
  );
}
