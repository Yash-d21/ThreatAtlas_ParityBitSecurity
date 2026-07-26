import React from 'react';
import { cn } from '../../lib/utils';
import {
	LucideIcon,
	PlusIcon,
} from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'div'> & {
	icon: LucideIcon;
	label: string;
	value: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	// Content props
	title?: string;
	description?: string;
	contactInfo?: ContactInfoProps[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Contact With Us',
	description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
	contactInfo,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'bg-[#0b0415]/90 border border-white/10 rounded-3xl relative grid h-full w-full shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl md:grid-cols-2 lg:grid-cols-3 overflow-hidden text-white',
				className,
			)}
			{...props}
		>
			<PlusIcon className="absolute top-4 left-4 h-5 w-5 text-brand-accent/40 pointer-events-none" />
			<PlusIcon className="absolute top-4 right-4 h-5 w-5 text-brand-accent/40 pointer-events-none" />
			<PlusIcon className="absolute bottom-4 left-4 h-5 w-5 text-brand-accent/40 pointer-events-none" />
			<PlusIcon className="absolute right-4 bottom-4 h-5 w-5 text-brand-accent/40 pointer-events-none" />
			<div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full space-y-6 px-6 py-8 md:p-10">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-xs font-mono font-semibold uppercase tracking-wider">
						<span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" /> Direct Briefing Channel
					</div>
					<h1 className="text-3xl font-display font-semibold md:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
						{title}
					</h1>
					<p className="text-gray-400 max-w-xl text-sm md:text-base leading-relaxed">
						{description}
					</p>
					<div className="grid gap-6 grid-cols-1 sm:grid-cols-2 pt-4 border-t border-white/10">
						{contactInfo?.map((info, index) => (
							<ContactInfo key={index} {...info} />
						))}
					</div>
				</div>
			</div>
			<div
				className={cn(
					'bg-[#06020c]/60 flex h-full w-full items-center border-t border-white/10 p-6 md:p-8 md:col-span-1 md:border-t-0 md:border-l',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	className,
	...props
}: ContactInfoProps) {
	return (
		<div className={cn('flex items-center gap-3 py-2', className)} {...props}>
			<div className="bg-brand-accent/15 border border-brand-accent/20 rounded-xl p-3 text-brand-accent shrink-0">
				<Icon className="h-5 w-5" />
			</div>
			<div className="min-w-0">
				<p className="font-medium text-sm text-white">{label}</p>
				<p className="text-gray-400 text-xs sm:text-sm font-mono whitespace-nowrap">{value}</p>
			</div>
		</div>
	);
}
