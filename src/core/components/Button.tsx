import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'purple' | 'blue' | 'red' | 'white' | 'outline' | 'navy';

type ButtonSharedProps = {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
};

type ButtonLinkProps = ButtonSharedProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & {
    href: string;
  };

type NativeButtonProps = ButtonSharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonProps = ButtonLinkProps | NativeButtonProps;

export const Button = (props: ButtonProps) => {
  const {
    children,
    variant = 'purple',
    size = 'md',
    className = '',
  } = props;

  const baseStyles = "inline-flex min-h-12 items-center justify-center rounded-full font-bold transition-all active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-fu-blue disabled:cursor-not-allowed disabled:opacity-60";

  const variants: Record<ButtonVariant, string> = {
    purple: "bg-fu-pink text-white hover:bg-fu-pink-hover",
    blue: "border-2 border-fu-pink bg-white text-fu-pink hover:bg-[#FDE6F2]",
    red: "bg-summit-red text-white hover:bg-opacity-90",
    white: "bg-white text-fu-pink hover:bg-[#FDE6F2]",
    outline: "border-2 border-white text-white hover:bg-white hover:text-fu-pink",
    navy: "bg-fu-navy text-white hover:bg-fu-purple",
  };

  const sizes = {
    sm: "min-h-11 px-4 py-1.5 text-sm",
    md: "px-7 py-2.5 text-base",
    lg: "px-7 py-3 text-base",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      target,
      rel,
      children: linkChildren,
      variant: _variant,
      size: _size,
      className: _className,
      ...linkProps
    } = props;
    const isExternal = href.startsWith('http') || href.startsWith('mailto:');
    if (isExternal) {
      return (
        <a 
          href={href} 
          className={combinedClassName} 
          target={target || '_blank'} 
          rel={rel || 'noopener noreferrer'}
          {...linkProps}
        >
          {linkChildren}
        </a>
      );
    }
    return (
      <Link 
        href={href} 
        className={combinedClassName} 
        target={target} 
        rel={rel}
        {...linkProps}
      >
        {linkChildren}
      </Link>
    );
  }

  const {
    children: buttonChildren,
    variant: _variant,
    size: _size,
    className: _className,
    ...buttonProps
  } = props;

  return (
    <button
      className={combinedClassName}
      {...buttonProps}
    >
      {buttonChildren}
    </button>
  );
};