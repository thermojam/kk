import { foodBogina } from '@/content/food-bogina';
import { FoodBoginaReasonCard } from '@/components/food-bogina/FoodBoginaReasonCard';
import { FoodBoginaAudienceMobileCarousel } from '@/components/food-bogina/FoodBoginaAudienceMobileCarousel';

export function FoodBoginaAudience() {
    return (
        <section id="audience" className="container-page py-16 lg:py-24">
            <div className="mb-8">
                <p className="mb-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-primary-500">
                    {foodBogina.audience.eyebrow}
                </p>
                <h2 className="text-h2 max-w-[720px] text-neutral-900">
                    {foodBogina.audience.title}{' '}
                    <span className="font-serif text-[1.3em] font-normal italic text-primary-500">
                        {foodBogina.audience.titleAccent}
                    </span>
                </h2>
                <p className="text-body mt-4 max-w-[620px] text-neutral-500">
                    {foodBogina.audience.lead}
                </p>
            </div>

            <div className="hidden min-[861px]:grid min-[861px]:grid-cols-2 min-[861px]:gap-[18px] min-[1024px]:grid-cols-3">
                {foodBogina.reasons.map((reason, index) => (
                    <FoodBoginaReasonCard key={reason.id} item={reason} index={index} />
                ))}
            </div>

            <div className="min-[861px]:hidden">
                <FoodBoginaAudienceMobileCarousel items={foodBogina.reasons} />
            </div>
        </section>
    );
}
