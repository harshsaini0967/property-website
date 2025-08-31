import React, { useState } from 'react';
import { MapPin, Bed, Bath, Square, Star, Heart, Compass, Eye, Play } from 'lucide-react';
import { Property } from '../hooks/useProperties';
import PropertyDetails from './PropertyDetails';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.photos.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.photos.length) % property.photos.length);
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-yellow-200 transform hover:-translate-y-2">
      {/* Property Image Gallery */}
      <div className="relative overflow-hidden h-64">
        <img
          src={property.photos[currentImageIndex]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Image Navigation */}
        {property.photos.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              ←
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              →
            </button>
            
            {/* Image Indicators */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {property.photos.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex ? 'bg-yellow-500' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Premium Badge */}
        {property.premium && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center shadow-lg">
            <Star className="w-3 h-3 mr-1 fill-current" />
            PREMIUM
          </div>
        )}

        {/* Heart Icon */}
        <div 
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all duration-300 cursor-pointer group/heart"
          onClick={() => setIsLiked(!isLiked)}
        >
          <Heart className={`w-5 h-5 transition-all duration-300 ${
            isLiked ? 'text-red-500 fill-current' : 'text-gray-600 group-hover/heart:text-red-500'
          }`} />
        </div>

        {/* Featured Overlay */}
        {property.featured && (
          <div className="absolute bottom-4 left-4 bg-blue-900/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold">
            FEATURED
          </div>
        )}

        {/* Video Icon */}
        {property.videos.length > 0 && (
          <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white p-2 rounded-full">
            <Play className="w-4 h-4 fill-current" />
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="p-6">
        {/* Property ID */}
        <div className="text-xs text-gray-500 font-mono mb-2"></div>

        {/* Price */}
        <div className="text-2xl font-bold text-blue-900 mb-2">
          {property.price}
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-900 transition-colors duration-300">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-yellow-600" />
          <span className="text-sm">{property.location.address}</span>
        </div>

        {/* Property Specifications */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-xs text-gray-600">
          <div className="flex items-center">
            <Compass className="w-3 h-3 mr-1 text-blue-900" />
            <span>Direction: {property.direction}</span>
          </div>
          <div className="flex items-center">
            <Eye className="w-3 h-3 mr-1 text-blue-900" />
            <span>Facing: {property.face}</span>
          </div>
          <div className="col-span-2 flex items-center">
            <Square className="w-3 h-3 mr-1 text-blue-900" />
            <span>Plot: {property.sidePlane}</span>
          </div>
        </div>

        {/* Property Features */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-1 text-blue-900" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-1 text-blue-900" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-1 text-blue-900" />
            <span>{property.area} sq ft</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {property.description}
        </p>

        {/* CTA Buttons */}
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowDetails(true)}
            className="flex-1 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-md"
          >
            View Details
          </button>
          <button className="px-4 py-3 border-2 border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-900 hover:text-white transition-all duration-300">
            Schedule Tour
          </button>
        </div>
      </div>

      {/* Property Details Modal */}
      {showDetails && (
        <PropertyDetails 
          property={property} 
          onClose={() => setShowDetails(false)} 
        />
      )}
    </div>
  );
};

export default PropertyCard;