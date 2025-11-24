import { Link } from 'react-router-dom';
import Card, { CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import type { Product } from '../../types';

export interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const difficultyColors = {
    beginner: 'success' as const,
    intermediate: 'warning' as const,
    advanced: 'danger' as const,
  };

  return (
    <Card hoverable variant="elevated" className="overflow-hidden">
      <div className="aspect-video w-full overflow-hidden bg-gradient-to-br from-orange-100 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Fallback to placeholder gradient
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <CardHeader>
        <div className="flex justify-between items-start gap-2">
          <CardTitle className="line-clamp-1">{product.name}</CardTitle>
          {product.difficulty && (
            <Badge
              variant={difficultyColors[product.difficulty]}
              size="sm"
              pill
            >
              {product.difficulty}
            </Badge>
          )}
        </div>
        <CardDescription className="line-clamp-2 mt-2">
          {product.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {product.ritual_ids.length} ritual{product.ritual_ids.length > 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-1 text-gold font-bold">
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{product.points_value} points</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Link to={`/ritual/${product.ritual_ids[0]}`} className="w-full">
          <Button variant="primary" fullWidth>
            Start Ritual
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
