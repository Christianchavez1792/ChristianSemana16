import { useState } from "react";

export const Card = ({ titulo = "Titulo de la publicacion", descripcion }) => {
    const desDefault = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo possimus voluptates qui, iste quis recusandae dolore optio fuga distinctio vel iusto dolorem est odio rem quo, impedit praesentium veritatis ab.";

    const [likes, setLikes] = useState(0);
    const [liked, setLiked] = useState(false);

    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [loadingComments, setLoadingComments] = useState(false);

    const handleLike = () => {
        if (!liked) {
            setLikes(likes + 1);
            setLiked(true);
        } else {
            setLikes(likes - 1);
            setLiked(false);
        }
    };

    const handleToggleComments = async () => {
        if (!showComments) {
            setLoadingComments(true);
            try {
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/comments`
                );
                const data = await response.json();
                setComments(data.slice(0, 5));
            } catch (error) {
                console.error("Error cargando comentarios:", error);
            } finally {
                setLoadingComments(false);
            }
        }
        setShowComments(!showComments);
    };

    return (
        <article className='w-full border border-gray-200 shadow-sm rounded-2xl'>
            <header className='flex justify-between items-center p-2'>
                <div className='flex justify-start items-center gap-3'>
                    <img src="https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png"
                        className='w-12 rounded-full object-cover border border-gray-400'
                        alt="perfil del usuario" />
                    <div className='flex flex-col justify-start'>
                        <span>Usuario desconocido</span>
                        <small>emiluk@example.com</small>
                    </div>
                </div>
                <div className='flex flex-col items-end'>
                    <span className="font-semibold">{titulo}</span>
                    <small>Publicado el 20/06/2024</small>
                </div>
            </header>
            <div className='p-3'>
                <p>{descripcion ? descripcion : desDefault}</p>
            </div>
            <footer>
                <div className='flex justify-start items-center gap-3 p-2 border-t border-gray-200' >
                    <button onClick={handleLike} className={`px-3 py-1 rounded-xl cursor-pointer transition-colors ${liked ? "bg-blue-500 text-white"
                        : "bg-cyan-400 text-white hover:bg-cyan-600"}`}>❤️ Me gusta {likes > 0 && `(${likes})`} </button>
                    <button onClick={handleToggleComments} className='bg-cyan-400 text-white px-3 py-1 rounded-xl cursor-pointer hover:bg-cyan-600 transition-colors'>📰 Comentarios</button>
                </div>
            </footer>

            {showComments && (
                <div className="border-t border-gray-200 p-2">
                    {loadingComments ? (
                        <p className="text-gray-500">Cargando comentarios...</p>
                    ) : comments.length > 0 ? (
                        <ul className="flex flex-col gap-2">
                            {comments.map((comment) => (
                                <li key={comment.id} className="border-b border-gray-100 pb-2">
                                    <p className="font-semibold">{comment.name}</p>
                                    <small className="text-gray-500">{comment.email}</small>
                                    <p>{comment.body}</p>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-500">No hay comentarios</p>
                    )}
                </div>
            )}
        </article>
    );
};