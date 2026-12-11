import type { FoodBoginaReason } from '@/content/food-bogina';
import { cn } from '@/lib/cn';

type FoodBoginaReasonCardProps = { item: FoodBoginaReason; index: number };

export function FoodBoginaReasonCard({ item, index }: FoodBoginaReasonCardProps) {
    const featured = index === 0;
    return (
        <article
            className={cn(
                'flex h-full flex-col items-start rounded-lg p-6 lg:p-7',
                featured
                    ? 'justify-between bg-primary-500 text-neutral-0 min-[861px]:col-span-2 min-[1024px]:col-span-1 min-[1024px]:row-span-2'
                    : index === 3
                      ? 'bg-accent-50 text-neutral-900'
                      : 'bg-primary-50 text-neutral-900'
            )}
        >
            <div className="mb-5 flex w-full items-center justify-between gap-4">
                <span
                    aria-hidden="true"
                    className={cn(
                        'font-serif italic leading-none',
                        featured
                            ? 'text-[48px] text-accent-500 lg:text-[76px]'
                            : 'text-[32px] text-primary-500'
                    )}
                >
                    {String(index + 1).padStart(2, '0')}
                </span>
                <span
                    className={cn(
                        'text-[10px] font-extrabold uppercase tracking-[0.14em]',
                        featured ? 'text-accent-500' : 'text-primary-500'
                    )}
                >
                    {item.category}
                </span>
            </div>
            <h3
                className={cn(
                    'font-bold tracking-[-0.01em]',
                    featured
                        ? 'text-[28px] leading-[1.1] lg:mt-12 lg:text-[33px]'
                        : 'text-[21px] leading-[1.25]'
                )}
            >
                {item.title}
            </h3>
            <p
                className={cn(
                    'text-body mt-3',
                    featured ? 'text-neutral-0/80' : 'text-neutral-700'
                )}
            >
                {item.description}
            </p>
            <p
                className={cn(
                    'w-full font-serif text-[16px] italic',
                    featured
                        ? 'mt-8 border-t border-neutral-0/25 pt-5 text-accent-500'
                        : 'mt-auto pt-5 text-primary-500'
                )}
            >
                {item.focus}
            </p>
        </article>
    );
}
