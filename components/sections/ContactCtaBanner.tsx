import { TelegramButton } from '@/components/ui/TelegramButton';
import { TG_GOALS } from '@/lib/telegram';
import { firstSessionOffer } from '@/content/home';

export function ContactCtaBanner() {
    return (
        <div className="mt-12 flex flex-col items-center gap-5 px-6 py-8 text-center lg:py-12">
            <p className="max-w-md font-serif text-[28px] italic leading-tight text-neutral-900 lg:text-[34px]">
                {firstSessionOffer.summary}
            </p>
            <TelegramButton
                goal={TG_GOALS.servicesBanner}
                text={firstSessionOffer.tgText}
                variant="primary"
                size="md"
                className="h-[52px] w-full sm:h-11 sm:w-auto"
            >
                {firstSessionOffer.ctaLabel}
            </TelegramButton>
        </div>
    );
}
