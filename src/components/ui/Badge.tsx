import { HTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      pill = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center font-medium';

    const variantClasses = {
      default: 'bg-saffron text-white',
      success: 'bg-spiritual-green text-white',
      warning: 'bg-yellow-500 text-white',
      danger: 'bg-red-500 text-white',
      info: 'bg-blue-500 text-white',
      secondary: 'bg-gray-500 text-white',
    };

    const sizeClasses = {
      sm: 'text-xs px-2 py-0.5',
      md: 'text-sm px-2.5 py-0.5',
      lg: 'text-base px-3 py-1',
    };

    const shapeClasses = pill ? 'rounded-full' : 'rounded';

    return (
      <span
        ref={ref}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          shapeClasses,
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export interface AchievementBadgeProps extends HTMLAttributes<HTMLDivElement> {
  icon: string;
  title: string;
  earned?: boolean;
  description?: string;
}

export const AchievementBadge = forwardRef<HTMLDivElement, AchievementBadgeProps>(
  ({ className, icon, title, earned = false, description, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all duration-200',
          earned
            ? 'border-gold bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
            : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 opacity-60 grayscale',
          className
        )}
        {...props}
      >
        <div
          className={clsx(
            'text-4xl',
            earned && 'animate-bounce'
          )}
        >
          {icon}
        </div>
        <div className="text-center">
          <p className="font-bold text-sm text-gray-900 dark:text-white">{title}</p>
          {description && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              {description}
            </p>
          )}
        </div>
        {earned && (
          <div className="absolute top-2 right-2">
            <svg
              className="w-5 h-5 text-gold"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>
    );
  }
);

AchievementBadge.displayName = 'AchievementBadge';

export default Badge;
