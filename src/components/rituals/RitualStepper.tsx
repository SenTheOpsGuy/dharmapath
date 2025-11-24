import { HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { Check, Circle, Clock } from 'lucide-react';
import type { RitualStep } from '../../types';

export interface RitualStepperProps extends HTMLAttributes<HTMLDivElement> {
  steps: RitualStep[];
  currentStep: number;
  completedSteps: number[];
  onStepClick?: (stepNumber: number) => void;
}

export default function RitualStepper({
  steps,
  currentStep,
  completedSteps,
  onStepClick,
  className,
  ...props
}: RitualStepperProps) {
  const isStepCompleted = (stepNumber: number) => completedSteps.includes(stepNumber);
  const isStepCurrent = (stepNumber: number) => stepNumber === currentStep;

  return (
    <div className={clsx('space-y-4', className)} {...props}>
      {steps.map((step, index) => {
        const isCompleted = isStepCompleted(step.step_number);
        const isCurrent = isStepCurrent(step.step_number);
        const isLast = index === steps.length - 1;

        return (
          <div key={step.step_number} className="relative">
            <div
              className={clsx(
                'flex items-start gap-4 p-4 rounded-lg border-2 transition-all duration-200',
                isCurrent && 'border-saffron bg-orange-50 dark:bg-orange-900/20',
                isCompleted && 'border-spiritual-green bg-green-50 dark:bg-green-900/20',
                !isCurrent && !isCompleted && 'border-gray-200 dark:border-gray-700',
                onStepClick && 'cursor-pointer hover:border-saffron'
              )}
              onClick={() => onStepClick?.(step.step_number)}
            >
              {/* Step indicator */}
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <div className="w-8 h-8 rounded-full bg-spiritual-green flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                ) : isCurrent ? (
                  <div className="w-8 h-8 rounded-full bg-saffron flex items-center justify-center animate-pulse">
                    <Circle className="w-5 h-5 text-white" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-500 dark:text-gray-400 font-semibold">
                    {step.step_number + 1}
                  </div>
                )}
              </div>

              {/* Step content */}
              <div className="flex-grow">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className={clsx(
                      'font-semibold',
                      isCurrent && 'text-saffron',
                      isCompleted && 'text-spiritual-green',
                      !isCurrent && !isCompleted && 'text-gray-900 dark:text-white'
                    )}>
                      {step.title}
                      {step.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {step.description}
                    </p>
                  </div>

                  {step.duration && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                      <Clock className="w-3 h-3" />
                      <span>{step.duration}min</span>
                    </div>
                  )}
                </div>

                {step.audio && (
                  <div className="mt-2">
                    <span className="text-xs text-saffron font-medium">
                      🔊 Audio guided
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div className="ml-7 h-4 w-0.5 bg-gray-200 dark:bg-gray-700" />
            )}
          </div>
        );
      })}
    </div>
  );
}
