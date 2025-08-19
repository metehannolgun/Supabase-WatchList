interface CardProps {
  movie: { id: number; title: string; year: number };
  onDelete: () => void;
}

const Card = ({ movie, onDelete }: CardProps) => {
    
  return (
    <div className="p-4 border rounded shadow">
      <h3 className="font-bold">{movie.title}</h3>
      <p>{movie.year}</p>
      <button
        className="bg-red-500 text-white px-3 py-1 mt-2 rounded"
        onClick={onDelete}
      >
        Sil
      </button>
    </div>
  );
};

export default Card;
