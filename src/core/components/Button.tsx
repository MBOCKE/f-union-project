import React from 'react';
import Link from 'next/link';

export type ButtonVariant = 'purple' | 'blue' | 'pinkOutline' | 'red' | 'white' | 'outline' | 'navy';
export type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonSharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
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

type ButtonClassNameOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const baseStyles =
  "inline-flex min-h-11 items-center justify-center rounded-full text-center leading-snug whitespace-normal font-bold transition-all active:scale-95 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-fu-blue disabled:cursor-not-allowed disabled:border-transparent disabled:bg-gray-300 disabled:text-gray-600 disabled:opacity-100 disabled:hover:bg-gray-300 disabled:hover:text-gray-600";

const variants: Record<ButtonVariant, string> = {
  purple: "bg-fu-pink text-white hover:bg-fu-pink-hover",
  blue: "border-2 border-fu-pink bg-white text-fu-pink hover:bg-[#FDE6F2]",
  pinkOutline: "border-2 border-fu-pink bg-white text-fu-pink hover:bg-fu-pink hover:text-white",
  red: "bg-summit-red text-white hover:bg-opacity-90",
  white: "bg-white text-fu-pink hover:bg-[#FDE6F2]",
  outline: "border-2 border-white text-white hover:bg-white hover:text-fu-pink",
  navy: "bg-fu-navy text-white hover:bg-fu-purple",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "min-h-12 px-7 py-2.5 text-base",
  lg: "min-h-12 px-7 py-3 text-base",
};

export const getButtonClassName = ({
  variant = 'purple',
  size = 'md',
  className = '',
}: ButtonClassNameOptions = {}) =>
  `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`.trim();

export const Button = (props: ButtonProps) => {
  const {
    children,
    variant = 'purple',
    size = 'md',
    className = '',
  } = props;

  const combinedClassName = getButtonClassName({ variant, size, className });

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