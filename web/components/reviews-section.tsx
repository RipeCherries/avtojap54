'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Image from 'next/image';
import { sanityClient } from '@/lib/sanity';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);
const urlFor = (source: any) => builder.image(source);

interface Review {
  _id: string;
  name: string;
  car: string;
  stars: number;
  text: string;
  publishedAt: string;
  photos: {
    alt: string;
    asset: {
      _id: string;
      url: string;
    };
  }[];
}

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 sm:h-5 sm:w-5 ${i < rating ? 'fill-primary text-primary' : 'fill-white text-white'}`}
      />
    ))}
  </div>
);

const ReviewCardSkeleton = () => (
  <Card className="overflow-hidden p-0 animate-pulse">
    <div className="relative h-56 w-full bg-muted sm:h-64 md:h-72 lg:h-80" />
    <CardContent className="p-4 sm:p-6">
      <div className="mb-3 sm:mb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
          <div className="flex-1">
            <div className="mb-2 h-5 w-32 bg-muted rounded sm:h-6 sm:w-40" />
            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <div key={i} className="h-4 w-4 bg-muted rounded sm:h-5 sm:w-5" />
              ))}
            </div>
          </div>
          <div className="text-start sm:text-end">
            <div className="mb-1 h-4 w-24 bg-muted rounded" />
            <div className="h-3 w-20 bg-muted rounded sm:h-4" />
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-full bg-muted rounded" />
        <div className="h-4 w-3/4 bg-muted rounded" />
      </div>
    </CardContent>
  </Card>
);

const PhotoCarousel = ({
  photos,
  currentIndex,
  onPrev,
  onNext
}: {
  photos: Review['photos'];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
}) => (
  <div className="relative h-56 w-full sm:h-64 md:h-72 lg:h-80">
    {photos?.length > 0 && (
      <Image
        src={urlFor(photos[currentIndex].asset).width(600).url() || '/placeholder.svg'}
        alt={photos[currentIndex].alt}
        fill
        className="object-cover"
      />
    )}

    {photos?.length > 1 && (
      <>
        <button
          onClick={onPrev}
          className="cursor-pointer absolute left-1 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70 sm:left-2 sm:p-2"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-5 w-5 sm:h-4 sm:w-4" />
        </button>
        <button
          onClick={onNext}
          className="cursor-pointer absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70 sm:right-2 sm:p-2"
          aria-label="Next photo"
        >
          <ChevronRight className="h-5 w-5 sm:h-4 sm:w-4" />
        </button>
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
          {photos.map((_, idx) => (
            <div key={idx} className={`h-2 w-2 rounded-full ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`} />
          ))}
        </div>
      </>
    )}
  </div>
);

const ReviewCard = ({
  review,
  currentPhotoIndex,
  onPrevPhoto,
  onNextPhoto
}: {
  review: Review;
  currentPhotoIndex: number;
  onPrevPhoto: () => void;
  onNextPhoto: () => void;
}) => {
  const formatDate = (date: string) => {
    try {
      return new Date(date).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });
    } catch {
      return '';
    }
  };

  return (
    <Card className="overflow-hidden p-0">
      <PhotoCarousel
        photos={review.photos}
        currentIndex={currentPhotoIndex}
        onPrev={onPrevPhoto}
        onNext={onNextPhoto}
      />
      <CardContent className="p-4 sm:p-6">
        <div className="mb-3 sm:mb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
            <div className="flex-1">
              <h3 className="mb-1 text-base font-bold text-primary sm:text-lg">{review.name}</h3>
              <Stars rating={review.stars} />
            </div>
            <div className="text-start sm:text-end">
              <p className="text-sm text-primary-foreground">{review.car}</p>
              <p className="text-xs text-primary-foreground sm:text-sm">{formatDate(review.publishedAt)}</p>
            </div>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-primary-foreground text-justify sm:text-base">{review.text}</p>
      </CardContent>
    </Card>
  );
};

const ReviewsSection = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState<Record<string, number>>({});
  const [reviewsPerPage, setReviewsPerPage] = useState(3);

  useEffect(() => {
    const updateReviewsPerPage = () => {
      if (window.innerWidth < 768) {
        setReviewsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setReviewsPerPage(2);
      } else {
        setReviewsPerPage(3);
      }
    };

    updateReviewsPerPage();
    window.addEventListener('resize', updateReviewsPerPage);

    return () => window.removeEventListener('resize', updateReviewsPerPage);
  }, []);

  useEffect(() => {
    setCurrentPage(0);
  }, [reviewsPerPage]);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      const data = await sanityClient.fetch<Review[]>(`
        *[_type == "reviews"] | order(publishedAt desc)[0...9] {
          _id,
          name,
          car,
          stars,
          text,
          publishedAt,
          photos[] {
            alt,
            "asset": asset->{
              _id,
              url
            }
          }
        }
      `);
      setReviews(data);

      const initialIndexes: Record<string, number> = {};
      data.forEach((review) => {
        initialIndexes[review._id] = 0;
      });

      setCurrentPhotoIndex(initialIndexes);
      setLoading(false);
    };

    fetchReviews();
  }, []);

  const totalPages = Math.ceil(reviews.length / reviewsPerPage);
  const currentReviews = reviews.slice(currentPage * reviewsPerPage, currentPage * reviewsPerPage + reviewsPerPage);

  const changePhoto = (reviewId: string, totalPhotos: number, direction: 'next' | 'prev') => {
    setCurrentPhotoIndex((prev) => ({
      ...prev,
      [reviewId]:
        direction === 'next' ? (prev[reviewId] + 1) % totalPhotos : (prev[reviewId] - 1 + totalPhotos) % totalPhotos
    }));
  };

  return (
    <section id="reviews" className="relative px-4 pb-8 sm:px-6 sm:pb-12 md:px-8 md:pb-16 lg:px-12 xl:px-16">
      {/* Фоновой декоративный элемент */}
      <div
        className="absolute top-0 right-[5%] hidden 2xl:block h-full w-full bg-contain opacity-50 bg-left bg-no-repeat"
        style={{ backgroundImage: "url('/reviews-section-decorative-element.webp')" }}
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-6 text-center sm:mb-8 md:mb-10">
          <h2 className="mb-2 text-xl font-bold text-primary sm:mb-3 sm:text-2xl md:mb-4 md:text-3xl lg:text-4xl">
            Отзывы наших клиентов
          </h2>
          <p className="mx-auto max-w-3xl px-2 text-sm text-primary-foreground sm:px-4 sm:text-base md:text-lg">
            Реальные отзывы клиентов, которые уже получили свои автомобили
          </p>
        </div>
        <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-8">
          {loading
            ? Array.from({ length: reviewsPerPage }, (_, i) => <ReviewCardSkeleton key={i} />)
            : currentReviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  currentPhotoIndex={currentPhotoIndex[review._id] || 0}
                  onPrevPhoto={() => changePhoto(review._id, review.photos.length, 'prev')}
                  onNextPhoto={() => changePhoto(review._id, review.photos.length, 'next')}
                />
              ))}
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <Button
              variant="outline"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
              disabled={currentPage === 0}
              className="h-9 w-9 sm:h-10 sm:w-10"
            >
              <ChevronLeft className="h-4 w-4 text-primary" />
            </Button>

            <div className="flex gap-1.5 sm:gap-2">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  className={`cursor-pointer h-2.5 w-2.5 rounded-full sm:h-3 sm:w-3 ${index === currentPage ? 'bg-primary' : 'bg-white'}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages - 1))}
              disabled={currentPage === totalPages - 1}
              className="h-9 w-9 sm:h-10 sm:w-10"
            >
              <ChevronRight className="h-4 w-4 text-primary" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
