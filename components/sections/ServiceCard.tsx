import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { TelegramButton } from '@/components/ui/TelegramButton';
import { Badge } from '@/components/ui/Badge';
import { DisclaimerToggle } from '@/components/sections/DisclaimerToggle';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import type { Service } from '@/content/home';
import { cn } from '@/lib/cn';

type ServiceCardProps = { item: Service };

export function ServiceCard({ item }: ServiceCardProps) {
    const featured = item.featured === true;
    const showDisclaimerBeforePrices = item.id === 'bereginya' && Boolean(item.disclaimer);
    // Услуги со своей страницей задают href в контенте (см. content/home.ts) —
    // вся карточка ведёт туда, и кнопка CTA дублирует этот переход, а не
    // открывает Телеграм напрямую (это делает CTA уже на самой странице).
    const href = item.href;

    const prices = item.prices;

    return (
        <article
            className={cn(
                'relative flex h-full flex-col gap-1 rounded-lg p-5 transition-shadow duration-200',
                featured
                    ? 'bg-primary-500 text-neutral-0 shadow-[0_18px_50px_-28px_rgba(30,30,46,0.3)]'
                    : 'border border-neutral-100 bg-neutral-0 text-neutral-900 shadow-[0_18px_50px_-32px_rgba(30,30,46,0.18)]'
            )}
        >
            {href && (
                <Link href={href} className="absolute inset-0" aria-label={item.title}>
                    <span className="sr-only">{item.title}</span>
                </Link>
            )}

            <Badge tone={featured ? 'accent' : 'neutral'} className="self-start">
                {item.badge}
            </Badge>
            <div className="flex min-h-[92px] justify-center">
                <div
                    aria-hidden="true"
                    className={cn(
                        'pointer-events-none relative z-10 size-[92px] shrink-0 overflow-hidden rounded-full border-2 shadow-[0_0_0_1px_rgba(123,44,191,0.25)]',
                        featured ? 'border-neutral-0' : 'border-neutral-50'
                    )}
                >
                    <ResponsiveImage
                        name={item.image}
                        alt=""
                        widths={[180, 360]}
                        fallbackWidth={180}
                        width={92}
                        height={92}
                        sizes="92px"
                        loading="eager"
                        className="block h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="flex min-h-[5.5rem] flex-col gap-1">
                <h3
                    className={cn(
                        'text-h3 line-clamp-2 min-h-[2lh]',
                        featured ? 'text-neutral-0' : 'text-neutral-900'
                    )}
                >
                    {item.title}
                </h3>
                {item.subtitle && (
                    <p
                        className={cn(
                            'font-serif italic text-[16px]',
                            featured ? 'text-neutral-0/90' : 'text-primary-500'
                        )}
                    >
                        {item.subtitle}
                    </p>
                )}
            </div>

            <div
                className={cn(
                    'text-body flex flex-1 flex-col gap-3',
                    featured ? 'text-neutral-0/90' : 'text-neutral-700'
                )}
            >
                <p>{item.description}</p>
                {item.includes && (
                    <ul className="list-disc space-y-1 pl-5">
                        {item.includes.map((included) => (
                            <li key={included}>{included}</li>
                        ))}
                    </ul>
                )}
            </div>

            {showDisclaimerBeforePrices && item.disclaimer && (
                <DisclaimerToggle text={item.disclaimer} />
            )}

            {(prices.length > 0 || item.pricingNote) && (
                <div
                    className={cn(
                        'mt-auto flex flex-col gap-2 border-t pt-3.5',
                        featured ? 'border-neutral-0/20' : 'border-neutral-100'
                    )}
                >
                    {prices.length > 0 && (
                        <ul className="flex flex-col gap-2">
                            {prices.map((price) => (
                                <li
                                    key={price.value + (price.meta ?? '')}
                                    className="flex flex-wrap items-baseline gap-x-3 gap-y-1"
                                >
                                    <span
                                        className={cn(
                                            'font-serif italic font-medium leading-none tracking-[-0.01em] text-[32px] lg:text-[36px]',
                                            featured ? 'text-accent-500' : 'text-primary-500'
                                        )}
                                    >
                                        {price.value}
                                    </span>
                                    {price.meta && (
                                        <span
                                            className={cn(
                                                'text-[13px]',
                                                featured ? 'text-neutral-0/85' : 'text-neutral-500'
                                            )}
                                        >
                                            {price.meta}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                    {item.pricingNote && (
                        <p
                            className={cn(
                                'font-serif italic text-[13px]',
                                featured ? 'text-neutral-0/85' : 'text-neutral-500'
                            )}
                        >
                            {item.pricingNote}
                        </p>
                    )}
                </div>
            )}

            {!showDisclaimerBeforePrices && item.disclaimer && <DisclaimerToggle text={item.disclaimer} />}

            {href ? (
                <Button
                    href={href}
                    variant="primary"
                    className={cn(
                        prices.length === 0 && !item.pricingNote && 'mt-auto',
                        featured && '!bg-neutral-0 !text-primary-500 hover:!bg-neutral-50'
                    )}
                >
                    {item.cta.label}
                </Button>
            ) : (
                item.cta.tgGoal &&
                item.cta.tgText && (
                    <TelegramButton
                        goal={item.cta.tgGoal}
                        text={item.cta.tgText}
                        variant="primary"
                        className={cn(
                            prices.length === 0 && !item.pricingNote && 'mt-auto',
                            featured && '!bg-neutral-0 !text-primary-500 hover:!bg-neutral-50'
                        )}
                    >
                        {item.cta.label}
                    </TelegramButton>
                )
            )}
        </article>
    );
}
