import { useState } from 'react';

function PostForm() {
  const [post, setPost] = useState('');
  const [statusText, setStatusText] = useState('Ожидаем действия');
  const [isPublished, setIsPublished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(e) {
    setPost(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!post) {
      return;
    }

    const count = Math.random();
    setIsLoading(true);
    setStatusText('Публикация');

    setTimeout(() => {
      if (count < 0.3) {
        setStatusText('Ошибка');
        setIsLoading(false);
      } else {
        setStatusText('Пост опубликован');
        setIsPublished(true);
        setIsLoading(false);
      }
    }, 1500);
  }

  function handleSaveAsDraft() {
    setStatusText('Сохранено как черновик');
  }

  function handleReset() {
    setPost('');
    setStatusText('Ожидаем действия');
    setIsPublished(false);
    setIsLoading(false);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <textarea
          value={post}
          onChange={handleChange}
          disabled={isPublished || isLoading}
          placeholder="Введите текст поста"
        ></textarea>
        <div style={{ display: 'flex' }}>
          <button
            type="button"
            onClick={handleSaveAsDraft}
            disabled={isPublished || isLoading}
          >
            Сохранить как черновик
          </button>
          <button disabled={isPublished || isLoading}>Опубликовать</button>
          <button type="button" disabled={isLoading} onClick={handleReset}>
            Сбросить
          </button>
        </div>
      </form>
      <p>{statusText}</p>
    </>
  );
}

export default PostForm;
