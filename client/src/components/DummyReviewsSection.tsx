import { StarIcon } from "lucide-react";
import { dummyReviewsData } from "../assets/assets";

interface DummyReviewsSectionProps {
  productId: string;
}

const DummyReviewsSection = ({ productId }: DummyReviewsSectionProps) => {
  // Find reviews matching this product ID
  const productReviewsGroup = dummyReviewsData.find((group) => group.productId === productId);
  const reviews = productReviewsGroup ? productReviewsGroup.reviews : [];

  if (reviews.length > 0) {
    return (
      <div className="mt-12 bg-white/50 rounded-2xl p-6 md:p-8">
        <h3 className="text-xl font-bold mb-6">Customer Reviews ({reviews.length})</h3>
        
        <div className="space-y-6 divide-y divide-app-border/30">
          {reviews.map((review, index) => (
            <div key={review.id} className={`pt-6 ${index === 0 ? 'pt-0' : ''}`}>
              
              {/* Review details Header: Avatar, Name, and Stars */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  
                  {/* 1. Avatar (First two letters of user's name) */}
                  <div className="w-10 h-10 rounded-full bg-app-green/10 flex items-center justify-center text-app-green font-semibold uppercase text-sm">
                    {review.userName.substring(0, 2)}
                  </div>
                  
                  {/* 2. Name & Date */}
                  <div>
                    <h4 className="font-semibold text-sm">{review.userName}</h4>
                    <span className="text-xs text-app-text-light">{review.date}</span>
                  </div>
                </div>

                {/* 3. Star Ratings Display */}
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={`w-3.5 h-3.5 ${
                        star <= review.rating 
                          ? 'text-app-warning fill-app-warning' 
                          : 'text-app-border'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* 4. Review Comment Text */}
              <p className="text-sm text-app-text-light pl-13 leading-relaxed">
                {review.comment}
              </p>

            </div>
          ))}
        </div>
      </div>
    );
  }

 
  return (
    <div className="mt-12 bg-white/50 rounded-2xl p-6 md:p-8">
      <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
      <p className="text-app-text-light text-sm">No reviews yet for this product.</p>
    </div>
  );
};

export default DummyReviewsSection;