
import React, { useState, useEffect, useRef } from 'react';
import { CommentForm } from './CommentForm';
import { ListComment } from './ListComment';


export const Post = () => {
  const [likes, setLikes] = useState(222);
  const [shares, setShares] = useState(5);
  const [showCommentForm, setShowCommentForm] = useState(false);

  const users = [
    { name: 'Juan Pérez', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { name: 'Ana Gómez', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { name: 'Carlos Ruiz', avatar: 'https://randomuser.me/api/portraits/men/65.jpg' },
    { name: 'Lucía Torres', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { name: 'Pedro Sánchez', avatar: 'https://randomuser.me/api/portraits/men/12.jpg' }
  ];

  const defaultComments = [
    { text: '¡Excelente post!', user: users[0], likes: 2, replies: [] },
    { text: 'Me gusta mucho el contenido.', user: users[1], likes: 1, replies: [] },
    { text: '¿Dónde conseguiste esa imagen?', user: users[2], likes: 0, replies: [] },
    { text: 'Saludos desde México!', user: users[3], likes: 3, replies: [] },
    { text: 'Muy divertido 😂', user: users[4], likes: 0, replies: [] }
  ];

  const [comments, setComments] = useState(defaultComments);
  const commentFormRef = useRef(null);
  // Función para agregar un comentario
  const addComment = (text) => {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    setComments([...comments, { text, user: randomUser, likes: 0, replies: [] }]);
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  const handleShare = () => {
    setShares(shares + 1);
  };

  const handleComment = () => {
    setShowCommentForm((prev) => !prev);
  };

  useEffect(() => {
    if (showCommentForm && commentFormRef.current) {
      // Si el formulario tiene un input, lo enfocamos
      const input = commentFormRef.current.querySelector('input, textarea');
      if (input) input.focus();
    }
  }, [showCommentForm]);

  return (
    <div className="card mb-4 shadow-sm" style={{ maxWidth: '500px', margin: 'auto' }}>
      <div className="card-header d-flex align-items-center bg-white border-0 pb-0">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="avatar" className="rounded-circle me-2" style={{ width: '40px', height: '40px' }} />
        <div>
          <span className="fw-bold">Juan Pérez</span><br />
          <small className="text-muted">Hace 2 horas</small>
        </div>
      </div>
      <div className="card-body pt-2">
        <p className="mb-2">🗿🗿 SHHHH 🗿🗿</p>
        <img src="https://i.pinimg.com/736x/34/ac/40/34ac40ae1501033c5bffdbf7bba5d508.jpg" className="img-fluid rounded" alt="post" />
      </div>
      {/* Sección de interacción estilo Facebook */}
      <div className="card-footer bg-white border-0">
        <div className="d-flex justify-content-between align-items-center px-2" style={{ fontSize: '1rem' }}>
          <div className="d-flex align-items-center gap-1">
            {/* Íconos de reacciones */}
            <span style={{ fontSize: '1.2rem' }}>
              <i className="bi bi-hand-thumbs-up-fill text-primary" style={{ background: '#fff', borderRadius: '50%', padding: '2px' }}></i>
              <i className="bi bi-heart-fill text-danger ms-1" style={{ background: '#fff', borderRadius: '50%', padding: '2px' }}></i>
              <span role="img" aria-label="care" className="ms-1" style={{ fontSize: '1.2rem' }}>😮</span>
            </span>
            <span className="ms-2">{likes}</span>
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="text-muted">{comments.length} comentarios</span>
            <span className="text-muted">{shares} veces compartido</span>
          </div>
        </div>
        <hr className="my-2" />
        <div className="d-flex justify-content-between px-2">
          <button className="btn btn-light w-100 me-2 d-flex align-items-center justify-content-center" onClick={handleLike}>
            <i className="bi bi-hand-thumbs-up me-2"></i>Me gusta
          </button>
          <button className="btn btn-light w-100 mx-2 d-flex align-items-center justify-content-center" onClick={handleComment}>
            <i className="bi bi-chat me-2"></i>Comentar
          </button>
          <button className="btn btn-light w-100 ms-2 d-flex align-items-center justify-content-center" onClick={handleShare}>
            <i className="bi bi-share me-2"></i>Compartir
          </button>
        </div>
        {/* Mostrar el formulario de comentario debajo de los botones */}
        {showCommentForm && (
          <div ref={commentFormRef} className="mt-3">
            <CommentForm onAddComment={addComment} />
            <ListComment comments={comments} setComments={setComments} />
          </div>
        )}
      </div>
    </div>
  );
};
