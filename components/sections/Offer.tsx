import { TelegramButton } from '@/components/ui/TelegramButton';
import { TG_GOALS } from '@/lib/telegram';
import { firstSessionOffer } from '@/content/home';

export function Offer() {
    return (
        <section className="bg-white">
            <div className="container-page flex flex-col items-center px-6 py-16 text-center lg:py-24">
                <h2 className="font-serif text-[28px] italic leading-tight text-neutral-900 lg:text-[34px]">
                    Готова вернуться к себе?
                </h2>
                <p className="mt-5 max-w-2xl text-body text-neutral-700">
                    {firstSessionOffer.summary}. {firstSessionOffer.description}
                </p>
                <TelegramButton
                    goal={TG_GOALS.offer}
                    text={firstSessionOffer.tgText}
                    variant="accent"
                    size="md"
                    className="mt-8 h-[52px] w-full sm:h-11 sm:w-auto"
                >
                    {firstSessionOffer.ctaLabel}
                </TelegramButton>
                <p className="mt-4 text-sm text-primary-500">Отвечаю лично, обычно в течение дня</p>
            </div>
        </section>
    );
}
