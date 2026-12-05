const base =
  'inline-flex min-h-[48px] items-center justify-center px-6 py-3 font-body text-[0.9375rem] font-medium border transition-colors duration-200';

const variants = {
  solid: {
    light: 'bg-ink text-paper border-ink hover:bg-accent-deep hover:border-accent-deep',
    dark: 'bg-paper text-navy border-paper hover:bg-accent-light hover:border-accent-light',
  },
  outline: {
    light: 'border-ink text-ink hover:bg-ink hover:text-paper',
    dark: 'border-paper/60 text-paper hover:bg-paper hover:text-navy',
  },
};

export default function Button({ href, variant = 'solid', dark = false, className = '', children, ...rest }) {
  const external = /^https?:/.test(href || '');
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <a href={href} className={`${base} ${variants[variant][dark ? 'dark' : 'light']} ${className}`} {...ext} {...rest}>
      {children}
    </a>
  );
}
