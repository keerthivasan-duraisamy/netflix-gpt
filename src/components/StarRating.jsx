// components/StarRating.jsx
import { Star } from "lucide-react";

const StarRating = ({ rating, reviews = 0 }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={18}
            className={
              star <= Math.round(rating)
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }
          />
        ))}
      </div>
      <span className="text-sm font-medium text-gray-600">
        {rating} ({reviews} reviews)
      </span>
    </div>
  );
};

export default StarRating;
