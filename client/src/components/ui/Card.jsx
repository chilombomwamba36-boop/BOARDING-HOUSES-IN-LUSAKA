import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Card({ className, ...props }) {
    return (
        <div
            className={twMerge('bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden', className)}
            {...props}
        />
    );
}

export function CardHeader({ className, ...props }) {
    return <div className={twMerge('p-6 pb-3', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
    return <div className={twMerge('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
    return <div className={twMerge('p-6 pt-0 flex items-center', className)} {...props} />;
}
