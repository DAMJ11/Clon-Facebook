import React, { useState } from 'react';
import { CommentForm } from './CommentForm';

const REACTIONS = [
  { icon: <i className="bi bi-hand-thumbs-up-fill text-primary"></i>, label: 'Me gusta', key: 'like' },
  { icon: <i className="bi bi-heart-fill text-danger"></i>, label: 'Me encanta', key: 'love' },
  { icon: <span role="img" aria-label="care">🥰</span>, label: 'Me importa', key: 'care' },
  { icon: <span role="img" aria-label="haha">😂</span>, label: 'Me divierte', key: 'haha' },
  { icon: <span role="img" aria-label="wow">😮</span>, label: 'Me asombra', key: 'wow' },
  { icon: <span role="img" aria-label="sad">😢</span>, label: 'Me entristece', key: 'sad' },
  { icon: <span role="img" aria-label="angry">😡</span>, label: 'Me enoja', key: 'angry' }
];

export const ListComment = ({ comments, setComments }) => {
  const [replyIndex, setReplyIndex] = useState(null);
  const [showReactions, setShowReactions] = useState(null);

  // Cerrar el menú de reacciones al hacer clic fuera
  React.useEffect(() => {
    const handleClick = (e) => {
      if (!e.target.closest('.reaction-menu')) {
        setShowReactions(null);
      }
    };
    if (showReactions !== null) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleClick);
    };
  }, [showReactions]);

  if (!comments || comments.length === 0) {
    return <div className="text-muted">No hay comentarios aún.</div>;
  }

  // Manejar like en comentario (por defecto 'Me gusta')
  const handleLike = (idx) => {
    setComments(comments.map((c, i) =>
      i === idx
        ? { ...c, likes: c.likes + 1, reaction: 'like' }
        : c
    ));
  };

  // Manejar selección de reacción
  const handleReaction = (idx, reactionKey) => {
    setComments(comments.map((c, i) =>
      i === idx
        ? { ...c, likes: c.likes + 1, reaction: reactionKey }
        : c
    ));
    setShowReactions(null);
  };

  // Manejar mostrar formulario de respuesta
  const handleReply = (idx) => {
    setReplyIndex(idx === replyIndex ? null : idx);
  };

  // Manejar agregar respuesta
  const addReply = (text) => {
    if (replyIndex !== null) {
      const newComments = comments.map((c, i) =>
        i === replyIndex ? { ...c, replies: [...c.replies, text] } : c
      );
      setComments(newComments);
      setReplyIndex(null);
    }
  };

  // Mostrar fecha simulada
  const getDate = () => '3 días';

  return (
    <div className="mt-3">
      {comments.map((c, idx) => (
        <div key={idx} className="border rounded p-2 mb-2 bg-light position-relative">
          <div className="d-flex align-items-center gap-2 mb-1">
            <img src={c.user.avatar} alt={c.user.name} className="rounded-circle" style={{ width: '32px', height: '32px' }} />
            <div>
              <span className="fw-bold">{c.user.name}</span>
              <div>{c.text}</div>
            </div>
          </div>
          <div className="d-flex align-items-center gap-3 ms-5 mb-1" style={{ fontSize: '0.95rem' }}>
            <span className="text-muted">{getDate()}</span>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <button
                className="btn btn-outline-primary btn-sm px-2"
                onClick={() => {
                  setShowReactions(showReactions === idx ? null : idx);
                }}
              >
                Me gusta
              </button>
              {/* Reacciones al hacer clic */}
              {showReactions === idx && (
                <div className="reaction-menu d-flex gap-2 mb-2 ms-0 p-1 bg-secondary rounded shadow position-absolute" style={{ top: '38px', left: 0, zIndex: 10 }}>
                  {REACTIONS.map((r, i) => (
                    <span key={i} style={{ fontSize: '1.5rem', cursor: 'pointer' }}
                      onClick={() => handleReaction(idx, r.key)}
                      title={r.label}
                    >{r.icon}</span>
                  ))}
                </div>
              )}
            </div>
            <button className="btn btn-outline-secondary btn-sm px-2" onClick={() => handleReply(idx)}>
              Responder
            </button>
          </div>
          {/* Contador de likes con ícono de reacción seleccionada */}
          <div className="d-flex align-items-center gap-1 ms-5 mb-1">
            {(() => {
              const selected = REACTIONS.find(r => r.key === c.reaction) || REACTIONS[0];
              return <span style={{ fontSize: '1.1rem' }}>{selected.icon}</span>;
            })()}
            <span className="fw-bold">{c.likes}</span>
          </div>
          {/* Mostrar número de respuestas */}
          {c.replies && c.replies.length > 0 && (
            <div className="ms-5 text-info" style={{ cursor: 'pointer', fontSize: '0.95rem' }}>
              Ver las {c.replies.length} respuestas
            </div>
          )}
          {/* Formulario de respuesta */}
          {replyIndex === idx && (
            <div className="mt-2 ms-5">
              <CommentForm onAddComment={addReply} />
            </div>
          )}
          {/* Mostrar respuestas */}
          {c.replies && c.replies.length > 0 && (
            <div className="mt-2 ms-5">
              {c.replies.map((r, i) => (
                <div key={i} className="border rounded p-2 mb-2 bg-white">
                  <span className="fw-bold text-primary">Respuesta:</span> {r}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
